import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page/PageHero";
import { ArrowRight, Button } from "@/components/ui/brand-button";
import { FormStatus, useFormSubmission } from "@/components/ui/FormStatus";
import type { FieldRule } from "@/lib/forms";

const SCHEDULE_RULES: Record<string, FieldRule> = {
  name: { label: "Nome do solicitante", required: true, max: 120 },
  institution: { label: "Instituição", required: true, max: 160 },
  email: { label: "E-mail", required: true, type: "email", max: 160 },
  phone: { label: "Telefone", required: true, type: "phone", max: 20 },
  notes: { label: "Observações", max: 2000 },
};
import { TextArea, TextField } from "@/components/ui/Field";

const TITLE = "Solicitar cronograma de hemácias-teste — ImunoScan";
const DESCRIPTION =
  "Solicite à ImunoScan um cronograma de remessas periódicas de hemácias-teste para a sua instituição.";

export const Route = createFileRoute("/cronograma-hemacias-teste")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SchedulePage,
});

function SchedulePage() {
  const { phase, errors, submit, clearError } = useFormSubmission("cronograma-hemacias-teste", SCHEDULE_RULES);
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <>
      <PageHero
        eyebrow="Hemácias-teste"
        title="Solicitar cronograma de hemácias-teste"
        subtitle={DESCRIPTION}
        crumbs={[
          { label: "Início", to: "/" },
          { label: "Produtos", to: "/produtos" },
          { label: "Hemácias-teste", to: "/produtos/hemacias-teste" },
          { label: "Cronograma" },
        ]}
      />

      <section className="section-y">
        <div className="shell max-w-3xl">
          <form
              noValidate
              className="space-y-5"
              onSubmit={async (event) => {
                event.preventDefault();
                const ok = await submit({ name, institution, email, phone, notes });
                if (ok) {
                  setName("");
                  setInstitution("");
                  setEmail("");
                  setPhone("");
                  setNotes("");
                }
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Nome do solicitante" required maxLength={120} error={errors["name"]} value={name} onChange={(v) => { setName(v); clearError("name"); }} />
                <TextField label="Instituição" required maxLength={160} error={errors["institution"]} value={institution} onChange={(v) => { setInstitution(v); clearError("institution"); }} />
                <TextField label="E-mail" type="email" required maxLength={160} error={errors["email"]} value={email} onChange={(v) => { setEmail(v); clearError("email"); }} />
                <TextField label="Telefone" type="tel" required maxLength={20} error={errors["phone"]} value={phone} onChange={(v) => { setPhone(v); clearError("phone"); }} />
              </div>
              <TextArea label="Observações (opcional)" maxLength={2000} error={errors["notes"]} value={notes} onChange={(v) => { setNotes(v); clearError("notes"); }} rows={5} />
              <FormStatus phase={phase} />
              <Button type="submit" size="lg" disabled={phase === "submitting"} aria-busy={phase === "submitting"}>
                {phase === "submitting" ? "Enviando…" : "Enviar solicitação de cronograma"}
                <ArrowRight />
              </Button>
              <p className="text-sm text-ink-600">Envio online ainda não ativado. Para solicitar o cronograma, ligue (31) 3488-1871. Os dados preenchidos não serão transmitidos.</p>
            </form>
        </div>
      </section>
    </>
  );
}
