import { render } from "@react-email/render";
import { createElement } from "react";
import { Resend } from "resend";
import { ContactConfirmationEmail } from "@/emails/contact-confirmation";
import { ContactNotificationEmail } from "@/emails/contact-notification";
import {
  contactSubmissionSchema,
  isContactField,
  isContactValidationErrorKey,
  type ContactField,
} from "@/lib/contact/schema";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { site } from "@/lib/site";

const turnstileUrl = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaxRequests = 5;
const rateLimitMaxClients = 5000;
const rateLimitEntries = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: Request) {
  const cloudflareIp = request.headers.get("cf-connecting-ip")?.trim();
  const forwardedIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (cloudflareIp || forwardedIp || "unknown").slice(0, 80);
}

function consumeRateLimit(clientKey: string) {
  const now = Date.now();
  const current = rateLimitEntries.get(clientKey);

  if (current && current.resetAt > now) {
    if (current.count >= rateLimitMaxRequests) {
      return {
        allowed: false,
        retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
      };
    }

    current.count += 1;
    return { allowed: true, retryAfter: 0 };
  }

  if (rateLimitEntries.size >= rateLimitMaxClients) {
    for (const [key, entry] of rateLimitEntries) {
      if (entry.resetAt <= now) rateLimitEntries.delete(key);
    }
  }

  if (rateLimitEntries.size >= rateLimitMaxClients) {
    return { allowed: false, retryAfter: Math.ceil(rateLimitWindowMs / 1000) };
  }

  rateLimitEntries.set(clientKey, {
    count: 1,
    resetAt: now + rateLimitWindowMs,
  });
  return { allowed: true, retryAfter: 0 };
}

function validationResponse(
  fieldErrors: Partial<Record<ContactField, string>> = {},
) {
  return Response.json(
    { error: "validation", fieldErrors },
    { status: 400 },
  );
}

async function verifyTurnstile(
  token: string,
  secret: string,
  clientIp: string,
): Promise<"verified" | "rejected" | "unavailable"> {
  const body = new URLSearchParams({ secret, response: token });
  if (clientIp !== "unknown") body.set("remoteip", clientIp);

  const response = await fetch(turnstileUrl, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) return "unavailable";

  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    typeof result.success !== "boolean"
  ) {
    return "unavailable";
  }

  return result.success ? "verified" : "rejected";
}

function fieldErrorsFromZod(error: {
  issues: Array<{ path: PropertyKey[]; message: string }>;
}) {
  const fieldErrors: Partial<Record<ContactField, string>> = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      isContactField(field) &&
      isContactValidationErrorKey(issue.message) &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}

export async function POST(request: Request) {
  const clientIp = getClientKey(request);
  const rateLimit = consumeRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return Response.json(
      { error: "rateLimit" },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfter) },
      },
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 12_000) {
    return validationResponse();
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return validationResponse();
  }

  const submission = contactSubmissionSchema.safeParse(payload);
  if (!submission.success) {
    return validationResponse(fieldErrorsFromZod(submission.error));
  }

  const { data } = submission;
  if (data.website) return validationResponse();

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret) {
    console.error("Contact form is missing Turnstile configuration.");
    return Response.json({ error: "configuration" }, { status: 503 });
  }

  let turnstileResult: "verified" | "rejected" | "unavailable";
  try {
    turnstileResult = await verifyTurnstile(
      data.turnstileToken,
      turnstileSecret,
      clientIp,
    );
  } catch (error) {
    console.error("Turnstile site verification request failed.", error);
    return Response.json({ error: "turnstileUnavailable" }, { status: 503 });
  }

  if (turnstileResult === "rejected") {
    return Response.json({ error: "turnstile" }, { status: 403 });
  }

  if (turnstileResult === "unavailable") {
    console.error("Turnstile site verification returned an invalid response.");
    return Response.json({ error: "turnstileUnavailable" }, { status: 503 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Contact form is missing Resend configuration.");
    return Response.json({ error: "configuration" }, { status: 503 });
  }

  const recipient = process.env.CONTACT_TO_EMAIL || site.email;
  const copy = getDictionary(data.locale).contact;
  const notification = createElement(ContactNotificationEmail, {
    locale: data.locale,
    name: data.name,
    email: data.email,
    reason: data.reason,
    message: data.message,
  });
  const confirmation = createElement(ContactConfirmationEmail, {
    locale: data.locale,
    name: data.name,
    reason: data.reason ? copy.reasons[data.reason] : undefined,
    reasonLabel: copy.reasonLabel,
  });

  let notificationHtml: string;
  let notificationText: string;
  let confirmationHtml: string;
  let confirmationText: string;
  try {
    [notificationHtml, notificationText, confirmationHtml, confirmationText] =
      await Promise.all([
        render(notification),
        render(notification, { plainText: true }),
        render(confirmation),
        render(confirmation, { plainText: true }),
      ]);
  } catch (error) {
    console.error("Contact email rendering failed.", error);
    return Response.json({ error: "delivery" }, { status: 500 });
  }

  const resend = new Resend(apiKey);
  let error: { message: string } | null;
  try {
    ({ error } = await resend.batch.send(
      [
        {
          from,
          to: [recipient],
          replyTo: data.email,
          subject: copy.notificationSubject,
          html: notificationHtml,
          text: notificationText,
        },
        {
          from,
          to: [data.email],
          subject: copy.confirmationSubject,
          html: confirmationHtml,
          text: confirmationText,
        },
      ],
      { idempotencyKey: `contact/${data.submissionId}` },
    ));
  } catch (sendError) {
    console.error("Resend contact email batch request failed.", sendError);
    return Response.json({ error: "delivery" }, { status: 502 });
  }

  if (error) {
    console.error("Resend contact email batch failed.", error.message);
    return Response.json({ error: "delivery" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
