import { z } from "zod";
import type { FormId } from "@/content/types";

// Field rules for the contact form, with the error messages from the copy (C-07).
// Shared by the client form and /api/forms/[formId].

const fillIn = "Please fill in this field.";
const required = (max: number) => z.string().trim().min(1, fillIn).max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

export const formSchemas = {
  "F-01": z.object({
    name: required(120),
    email: required(200).email("Enter a valid work email, like name@company.com."),
    company: required(160),
    role: optionalText(120),
    topic: z.string().min(1, "Choose what you'd like help with."),
    message: required(4000),
    sourcePage: optionalText(200),
    // Honeypot. Real visitors leave it empty.
    website: z.string().max(0).optional().or(z.literal("")),
  }),
} satisfies Record<FormId, z.ZodTypeAny>;

export type FormValues<T extends FormId> = z.input<(typeof formSchemas)[T]>;

export function isFormId(value: string): value is FormId {
  return value in formSchemas;
}

export const formMeta: Record<FormId, { name: string }> = {
  "F-01": { name: "Talk to us" },
};
