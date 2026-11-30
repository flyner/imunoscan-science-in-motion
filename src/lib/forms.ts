/**
 * Camada de formulários: validação, preparação dos dados e envio.
 * Independente de hospedagem: o envio só acontece quando VITE_FORMS_ENDPOINT
 * estiver configurado na implantação. Sem ele, nada é transmitido e o
 * resultado é "unavailable". Veja docs/manutencao-links-e-formularios.md.
 */
export type FormKind = "contato" | "cotacao" | "cronograma-hemacias-teste";

export type FieldRule = {
  label: string;
  required?: boolean;
  type?: "text" | "email" | "phone";
  max: number;
};

export type FieldErrors = Record<string, string>;

export type SubmitResult = { status: "success" } | { status: "error" } | { status: "unavailable" };

export const SUBMIT_FAILURE_MESSAGE =
  "Não foi possível enviar sua solicitação neste momento. Entre em contato com nossa equipe pelo telefone (31) 3488-1871.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateFields(
  values: Record<string, string>,
  rules: Record<string, FieldRule>,
): FieldErrors {
  const errors: FieldErrors = {};
  for (const [key, rule] of Object.entries(rules)) {
    const value = (values[key] ?? "").trim();
    if (!value) {
      if (rule.required) errors[key] = `Preencha o campo ${rule.label}.`;
      continue;
    }
    if (value.length > rule.max) {
      errors[key] = `${rule.label}: use no máximo ${rule.max} caracteres.`;
    } else if (rule.type === "email" && !EMAIL_RE.test(value)) {
      errors[key] = "Informe um e-mail válido, por exemplo nome@instituicao.com.br.";
    } else if (rule.type === "phone") {
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 13 || /[^\d\s()+-]/.test(value)) {
        errors[key] = "Informe um telefone válido com DDD, por exemplo (31) 3488-1871.";
      }
    }
  }
  return errors;
}

/** Remove espaços sobrando antes do envio. */
export function preparePayload<T extends Record<string, unknown>>(data: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) out[k] = typeof v === "string" ? v.trim() : v;
  return out as T;
}

export async function submitForm(kind: FormKind, data: Record<string, unknown>): Promise<SubmitResult> {
  const endpoint = import.meta.env["VITE_FORMS_ENDPOINT"] as string | undefined;
  if (!endpoint) return { status: "unavailable" };
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form: kind, submittedAt: new Date().toISOString(), data: preparePayload(data) }),
    });
    return response.ok ? { status: "success" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
