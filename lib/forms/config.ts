import type { FormId } from "@/content/types";

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "textarea" | "select";
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: FieldOption[];
  hint?: string;
  half?: boolean;
}

export interface FormConfig {
  id: FormId;
  submitLabel: string;
  fields: FieldDef[];
}

/** C-03. */
export const topicOptions: FieldOption[] = [
  { value: "ai-agents", label: "AI agents & automation" },
  { value: "industry-agents", label: "Industry agents" },
  { value: "flexible-talent", label: "Flexible talent & delivery" },
  { value: "enterprise-solutions", label: "Enterprise solutions" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
];

/** The contact form (C-02 to C-04). */
export const formConfigs: Record<FormId, FormConfig> = {
  "F-01": {
    id: "F-01",
    submitLabel: "Start the conversation",
    fields: [
      { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", placeholder: "Jane Smith", half: true },
      { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", placeholder: "jane@company.com", half: true },
      { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", placeholder: "Company name", half: true },
      { name: "role", label: "Job title", type: "text", autoComplete: "organization-title", placeholder: "e.g. VP of Operations", half: true },
      { name: "topic", label: "What can we help with?", type: "select", required: true, options: topicOptions },
      {
        name: "message",
        label: "Message",
        type: "textarea",
        required: true,
        hint: "A sentence or two on the process, project or skills you have in mind.",
      },
    ],
  },
};
