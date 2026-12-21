import { z } from "zod";

export const contactValidationErrorKeys = {
  nameRequired: "nameRequired",
  nameTooLong: "nameTooLong",
  nameInvalid: "nameInvalid",
  emailRequired: "emailRequired",
  emailInvalid: "emailInvalid",
  messageRequired: "messageRequired",
  messageTooLong: "messageTooLong",
  reasonInvalid: "reasonInvalid",
  turnstileRequired: "turnstileRequired",
} as const;

export type ContactValidationErrorKey =
  (typeof contactValidationErrorKeys)[keyof typeof contactValidationErrorKeys];

export type ContactField = "name" | "email" | "reason" | "message";

export const contactSubmissionSchema = z
  .object({
    locale: z.enum(["en", "es"]),
    submissionId: z.string().uuid(),
    name: z
      .string()
      .trim()
      .min(1, contactValidationErrorKeys.nameRequired)
      .max(100, contactValidationErrorKeys.nameTooLong)
      .regex(/^[^\u0000-\u001f\u007f]*$/, contactValidationErrorKeys.nameInvalid),
    email: z
      .string()
      .trim()
      .min(1, contactValidationErrorKeys.emailRequired)
      .max(254, contactValidationErrorKeys.emailInvalid)
      .email(contactValidationErrorKeys.emailInvalid),
    reason: z.enum(["", "internship", "freelance", "other"], {
      error: contactValidationErrorKeys.reasonInvalid,
    }),
    message: z
      .string()
      .trim()
      .min(1, contactValidationErrorKeys.messageRequired)
      .max(5000, contactValidationErrorKeys.messageTooLong),
    website: z.string().max(0).optional(),
    turnstileToken: z
      .string()
      .min(1, contactValidationErrorKeys.turnstileRequired)
      .max(2048, contactValidationErrorKeys.turnstileRequired),
  })
  .strict();

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

export function isContactValidationErrorKey(
  value: string,
): value is ContactValidationErrorKey {
  return Object.values(contactValidationErrorKeys).some((key) => key === value);
}

export function isContactField(value: unknown): value is ContactField {
  return value === "name" || value === "email" || value === "reason" || value === "message";
}
