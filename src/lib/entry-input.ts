import { mascaraCpf } from "@/components/paciente/paciente.utils";
import { formatCnpj, validateCpf, validateCnpj } from "@/lib/vitrine-gate";

/** Clinic IDs accept either personal or company registration; email stays intact. */
export function formatClinicIdentifier(value: string): string {
  if (!/^[\d.\-/]+$/.test(value)) return value;
  return value.replace(/\D/g, "").length > 11 ? formatCnpj(value) : mascaraCpf(value);
}

export function validateClinicIdentifier(value: string): boolean {
  return validateCpf(value) || validateCnpj(value);
}

/** Presentation only: identifiers containing letters remain untouched. */
export function formatEntryIdentifier(value: string): string {
  return /^[\d.\-]+$/.test(value) ? mascaraCpf(value) : value;
}

export function shouldAdvanceEntryField(key: string, field: {
  value: string;
  type: string;
  autoComplete: string;
  numeric: boolean;
  maxLength: number;
}): boolean {
  if (key === "Enter") return true;
  if (key !== " " || field.type === "password" || /password/.test(field.autoComplete)) return false;
  const cpfComplete = /^[\d.\-]+$/.test(field.value) && field.value.replace(/\D/g, "").length === 11;
  const cnpjComplete = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(field.value);
  const birthComplete = field.autoComplete === "bday" && /^\d{2}\/\d{2}\/\d{4}$/.test(field.value);
  const numericComplete = field.numeric && /^\d+$/.test(field.value) && field.maxLength > 0 && field.value.length === field.maxLength;
  return cpfComplete || cnpjComplete || birthComplete || numericComplete;
}

/** Scoped to entry forms, preserving native Tab, text editing and submission. */
export function handleEntryKeyDown(event: KeyboardEvent): void {
  if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !input.closest(".parxis-login-page") || !input.form || input.disabled || input.readOnly) return;
  if (!["text", "email", "tel", "password", "number", "date"].includes(input.type)) return;
  if (!shouldAdvanceEntryField(event.key, { value: input.value, type: input.type, autoComplete: input.autocomplete, numeric: input.inputMode === "numeric", maxLength: input.maxLength })) return;
  const fields = Array.from(input.form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, select"))
    .filter((field) => !field.disabled && !("readOnly" in field && field.readOnly) && field.getClientRects().length > 0);
  const next = fields[fields.indexOf(input) + 1];
  if (next) {
    event.preventDefault();
    next.focus();
  } else if (event.key === " ") {
    const submit = input.form.querySelector<HTMLButtonElement>('button[type="submit"]:not(:disabled)');
    if (submit) { event.preventDefault(); submit.focus(); }
  }
}