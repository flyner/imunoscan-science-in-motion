import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { project } from "@/lib/content";
import { PageHero } from "@/components/page/PageHero";
import { ArrowRight, Button, ButtonLink } from "@/components/ui/brand-button";
import { Field, TextArea, TextField } from "@/components/ui/Field";
import { FormStatus, useFormSubmission } from "@/components/ui/FormStatus";
import type { FieldRule } from "@/lib/forms";

const CONTACT_RULES: Record<string, FieldRule> = {
  name: { label: "Nome", required: true, max: 120 },
  institution: { label: "Instituição", max: 160 },
  email: { label: "E-mail", required: true, type: "email", max: 160 },
  subject: { label: "Assunto", required: true, max: 120 },
  message: { label: "Mensagem", required: true, max: 4000 },
};

const TITLE = "Contato e assessoria técnica — ImunoScan";
const DESCRIPTION =
  
  "Nossa equipe técnica está à disposição para oferecer suporte e esclarecer dúvidas sobre nossos reagentes, suas aplicações, metodologias e procedimentos imuno-hematológicos.";

const SUBJECTS = [
  "Dúvida técnica sobre reagente",
  "Metodologia e padronização de bancada",
  "Documentação e instruções de uso",
  "Outro assunto",
];

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { phase, errors, submit, clearError } = useFormSubmission("contato", CONTACT_RULES);
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECTS[0] ?? "");
  const [message, setMessage] = useState("");

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Assessoria técnica"
        subtitle={DESCRIPTION}
        crumbs={[{ label: "Início", to: "/" }, { label: "Contato" }]}
        tone="blue"
      />

      <section className="section-y">
        <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <form
            noValidate
            className="space-y-5"
            onSubmit={async (event) => {
              event.preventDefault();
              const ok = await submit({ name, institution, email, subject, message });
              if (ok) {
                setName("");
                setInstitution("");
                setEmail("");
                setMessage("");
              }
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Nome" required maxLength={120} error={errors["name"]} value={name} onChange={(v) => { setName(v); clearError("name"); }} />
              <TextField label="Instituição" maxLength={160} error={errors["institution"]} value={institution} onChange={(v) => { setInstitution(v); clearError("institution"); }} />
              <TextField label="E-mail" type="email" required maxLength={160} error={errors["email"]} value={email} onChange={(v) => { setEmail(v); clearError("email"); }} />
              <Field label="Assunto">
                {({ className, id }) => (
                  <select
                    id={id}
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className={`${className} h-11`}
                  >
                    {SUBJECTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            </div>
            <TextArea label="Mensagem" required maxLength={4000} error={errors["message"]} value={message} onChange={(v) => { setMessage(v); clearError("message"); }} rows={6} />
            <FormStatus phase={phase} />
            <Button type="submit" size="lg" disabled={phase === "submitting"} aria-busy={phase === "submitting"}>
              {phase === "submitting" ? "Enviando…" : "Enviar mensagem"}
              <ArrowRight />
            </Button>
            <p className="text-sm text-ink-600">Envio online ainda não ativado. Para atendimento, ligue (31) 3488-1871. Os dados preenchidos não serão transmitidos.</p>
          </form>

          <aside className="space-y-6">
            <div className="rounded-xl border bg-surface p-6">
              <h2 className="text-sm font-semibold text-ink-950">{project.legal_entity}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">
                Atendimento ao cliente:{" "}
                <a href="tel:+553134881871" className="font-semibold text-blue-700 hover:underline">
                  (31) 3488-1871
                </a>
              </p>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <h2 className="text-sm font-semibold text-ink-950">Precisa de preços?</h2>
              <p className="mt-2 text-sm text-ink-600">
                Solicitações comerciais seguem pelo fluxo de cotação, com seleção de itens.
              </p>
              <ButtonLink to="/cotacao" variant="secondary" className="mt-5">
                Ir para cotação
                <ArrowRight />
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
