import { useState } from "react";
import {
  SUBMIT_FAILURE_MESSAGE,
  submitForm,
  validateFields,
  type FieldErrors,
  type FieldRule,
  type FormKind,
} from "@/lib/forms";

export type FormPhase = "idle" | "submitting" | "success" | "error";

/** Estado compartilhado dos formulários: validação, processamento e resultado. */
export function useFormSubmission(kind: FormKind, rules: Record<string, FieldRule>) {
  const [phase, setPhase] = useState<FormPhase>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function submit(values: Record<string, string>, extra: Record<string, unknown> = {}) {
    if (phase === "submitting") return false;
    const found = validateFields(values, rules);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setPhase("idle");
      return false;
    }
    setPhase("submitting");
    const result = await submitForm(kind, { ...values, ...extra });
    // Sem confirmação real de recebimento, os dados permanecem no formulário.
    setPhase(result.status === "success" ? "success" : "error");
    return result.status === "success";
  }

  const clearError = (key: string) =>
    setErrors((current) => {
      if (!current[key]) return current;
      const { [key]: _removed, ...rest } = current;
      return rest;
    });

  return { phase, errors, submit, clearError, setPhase };
}

export function FormStatus({ phase }: { phase: FormPhase }) {
  if (phase === "error") {
    return (
      <p role="alert" className="rounded-lg border border-red-600 bg-surface p-4 text-sm text-ink-950">
        {SUBMIT_FAILURE_MESSAGE}
      </p>
    );
  }
  if (phase === "success") {
    return (
      <p role="status" className="rounded-lg border bg-surface p-4 text-sm text-ink-950">
        Solicitação recebida.
      </p>
    );
  }
  return null;
}
