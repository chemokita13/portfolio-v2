"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import {
  type FormEvent,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  contactSubmissionSchema,
  isContactField,
  isContactValidationErrorKey,
  type ContactField,
} from "@/lib/contact/schema";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/i18n/config";
import { trackEvent } from "@/lib/analytics";

type Copy = Dictionary["contact"];
type Status =
  | "idle"
  | "sending"
  | "sent"
  | "turnstile"
  | "validation"
  | "rateLimit"
  | "failure";
type FieldErrors = Partial<Record<ContactField, string>>;

function subscribeToTheme(callback: () => void) {
  window.addEventListener("themechange", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("themechange", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getThemeServerSnapshot(): "light" | "dark" {
  return "light";
}

function isApiError(value: unknown): value is { error: string; fieldErrors?: unknown } {
  return typeof value === "object" && value !== null && "error" in value &&
    typeof value.error === "string";
}

export function ContactForm({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Copy;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const submissionIdRef = useRef<string | null>(null);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [showTurnstileError, setShowTurnstileError] = useState(false);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  function resetChallenge() {
    setToken(null);
    turnstileRef.current?.reset();
  }

  function focusFirstInvalidField() {
    requestAnimationFrame(() => {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    });
  }

  function getValidationMessage(message: string) {
    return isContactValidationErrorKey(message)
      ? copy.errors[message]
      : copy.errors.invalidSubmission;
  }

  function handleValidationFailure(issues: Array<{ path: PropertyKey[]; message: string }>) {
    const nextErrors: FieldErrors = {};
    let hasTurnstileError = false;

    for (const issue of issues) {
      const field = issue.path[0];
      if (field === "turnstileToken") {
        hasTurnstileError = true;
      } else if (isContactField(field) && !nextErrors[field]) {
        nextErrors[field] = getValidationMessage(issue.message);
      }
    }

    setFieldErrors(nextErrors);
    setShowTurnstileError(hasTurnstileError);
    setStatus(
      Object.keys(nextErrors).length > 0
        ? "validation"
        : hasTurnstileError
          ? "turnstile"
          : "validation",
    );
    if (Object.keys(nextErrors).length > 0) focusFirstInvalidField();
    resetChallenge();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current || status === "sending") return;

    const formData = new FormData(formRef.current);
    const parsed = contactSubmissionSchema.safeParse({
      locale,
      submissionId: submissionIdRef.current ?? crypto.randomUUID(),
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      reason: String(formData.get("reason") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
      turnstileToken: token ?? "",
    });

    if (!parsed.success) {
      handleValidationFailure(parsed.error.issues);
      return;
    }

    setFieldErrors({});
    setStatus("sending");
    submissionIdRef.current = parsed.data.submissionId;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (response.ok) {
        trackEvent("contact_submit", {
          reason: parsed.data.reason,
          lang: locale,
        });
        formRef.current.reset();
        submissionIdRef.current = null;
        setStatus("sent");
        return;
      }

      if (isApiError(payload) && payload.error === "validation") {
        submissionIdRef.current = null;
        const nextErrors: FieldErrors = {};
        if (typeof payload.fieldErrors === "object" && payload.fieldErrors !== null) {
          for (const [field, message] of Object.entries(payload.fieldErrors)) {
            if (
              isContactField(field) &&
              typeof message === "string" &&
              isContactValidationErrorKey(message)
            ) {
              nextErrors[field] = copy.errors[message];
            }
          }
        }
        setFieldErrors(nextErrors);
        setShowTurnstileError(false);
        setStatus("validation");
        if (Object.keys(nextErrors).length > 0) focusFirstInvalidField();
      } else if (
        isApiError(payload) &&
        (payload.error === "turnstile" || payload.error === "turnstileUnavailable")
      ) {
        setShowTurnstileError(false);
        submissionIdRef.current = null;
        setStatus("turnstile");
      } else if (response.status === 429) {
        setShowTurnstileError(false);
        submissionIdRef.current = null;
        setStatus("rateLimit");
      } else {
        setShowTurnstileError(false);
        setStatus("failure");
      }
    } catch {
      setShowTurnstileError(false);
      setStatus("failure");
    } finally {
      resetChallenge();
    }
  }

  function clearFieldError(field: ContactField) {
    submissionIdRef.current = null;
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setShowTurnstileError(false);
    if (status !== "sending") setStatus("idle");
  }

  const statusMessages: Partial<Record<Status, string>> = {
    sending: copy.sending,
    sent: copy.success,
    turnstile: copy.errors.turnstile,
    validation: copy.errors.invalidSubmission,
    rateLimit: copy.errors.rateLimit,
    failure: copy.errors.failure,
  };
  const isError = status === "turnstile" || status === "validation" ||
    status === "rateLimit" || status === "failure";

  function fieldError(field: ContactField) {
    return fieldErrors[field] ?? "";
  }

  return (
    <form
      ref={formRef}
      className="contact-form"
      noValidate
      onSubmit={handleSubmit}
      aria-label={copy.formLabel}
      aria-busy={status === "sending"}
    >
      <div className="contact-fields">
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-name">
            {copy.nameLabel}
          </label>
          <input
            className="contact-input"
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={Boolean(fieldError("name"))}
            aria-describedby={fieldError("name") ? "contact-name-error" : undefined}
            onChange={() => clearFieldError("name")}
          />
          {fieldError("name") ? (
            <p className="contact-field-error" id="contact-name-error">
              {fieldError("name")}
            </p>
          ) : null}
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-email">
            {copy.emailLabel}
          </label>
          <input
            className="contact-input"
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(fieldError("email"))}
            aria-describedby={fieldError("email") ? "contact-email-error" : undefined}
            onChange={() => clearFieldError("email")}
          />
          {fieldError("email") ? (
            <p className="contact-field-error" id="contact-email-error">
              {fieldError("email")}
            </p>
          ) : null}
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-reason">
            {copy.reasonLabel} <span className="contact-optional">{copy.optional}</span>
          </label>
          <select
            className="contact-input contact-select"
            id="contact-reason"
            name="reason"
            defaultValue=""
            aria-invalid={Boolean(fieldError("reason"))}
            aria-describedby={fieldError("reason") ? "contact-reason-error" : undefined}
            onChange={() => clearFieldError("reason")}
          >
            <option value="">{copy.reasonNotSpecified}</option>
            <option value="internship">{copy.reasons.internship}</option>
            <option value="freelance">{copy.reasons.freelance}</option>
            <option value="other">{copy.reasons.other}</option>
          </select>
          {fieldError("reason") ? (
            <p className="contact-field-error" id="contact-reason-error">
              {fieldError("reason")}
            </p>
          ) : null}
        </div>

        <div className="contact-field contact-field-message">
          <label className="contact-label" htmlFor="contact-message">
            {copy.messageLabel}
          </label>
          <textarea
            className="contact-input contact-textarea"
            id="contact-message"
            name="message"
            maxLength={5000}
            required
            aria-invalid={Boolean(fieldError("message"))}
            aria-describedby={
              fieldError("message") ? "contact-message-error" : undefined
            }
            onChange={() => clearFieldError("message")}
          />
          {fieldError("message") ? (
            <p className="contact-field-error" id="contact-message-error">
              {fieldError("message")}
            </p>
          ) : null}
        </div>
      </div>

      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">{copy.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {siteKey ? (
        <div
          className="contact-challenge"
          role="group"
          aria-label={copy.verificationLabel}
        >
          <p className="meta contact-verification-label">
            {copy.verificationLabel}
          </p>
          <Turnstile
            key={theme}
            ref={turnstileRef}
            siteKey={siteKey}
            options={{ theme, action: "contact", language: locale }}
            onSuccess={(value) => {
              setToken(value);
              setShowTurnstileError(false);
              setStatus((current) => current === "turnstile" ? "idle" : current);
            }}
            onExpire={() => {
              setToken(null);
              setStatus("turnstile");
              turnstileRef.current?.reset();
            }}
            onError={() => {
              setToken(null);
              setStatus("turnstile");
              turnstileRef.current?.reset();
            }}
          />
        </div>
      ) : (
        <p className="contact-feedback contact-feedback-error" role="alert">
          {copy.errors.configuration}
        </p>
      )}

      {statusMessages[status] ? (
        <p
          className={`contact-feedback ${isError ? "contact-feedback-error" : "contact-feedback-success"}`}
          role={isError ? "alert" : "status"}
          aria-live={isError ? "assertive" : "polite"}
        >
          {statusMessages[status]}
        </p>
      ) : null}

      {status === "validation" && showTurnstileError ? (
        <p className="contact-feedback contact-feedback-error">
          {copy.errors.turnstileRequired}
        </p>
      ) : null}

      <button
        className="btn-primary contact-submit"
        type="submit"
        disabled={!siteKey || status === "sending"}
      >
        {status === "sending" ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
