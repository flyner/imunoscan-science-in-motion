import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/content";
import { PageHero } from "@/components/page/PageHero";
import { EvidenceNote } from "@/components/page/Blocks";
import { Button, ArrowRight } from "@/components/ui/brand-button";
import { TextArea, TextField } from "@/components/ui/Field";
import { FormStatus, useFormSubmission } from "@/components/ui/FormStatus";
import type { FieldRule } from "@/lib/forms";

const QUOTE_RULES: Record<string, FieldRule> = {
  institution: { label: "Instituição", required: true, max: 160 },
  contact: { label: "Responsável", required: true, max: 120 },
  email: { label: "E-mail", required: true, type: "email", max: 160 },
  phone: { label: "Telefone", type: "phone", max: 20 },
  city: { label: "Cidade / UF", max: 120 },
  notes: { label: "Volume estimado e observações", max: 4000 },
};

const TITLE = "Solicitar cotação — ImunoScan";
const DESCRIPTION =
  "Envie a relação de reagentes e o volume estimado para receber cotação técnica da ImunoScan.";

export const Route = createFileRoute("/cotacao")({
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
  component: Quote,
});

function Quote() {
  const { phase, errors, submit, clearError } = useFormSubmission("cotacao", QUOTE_RULES);
  const [institution, setInstitution] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const toggleItem = (id: string) =>
    setItems((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  return (
    <>
      <PageHero
        eyebrow="Cotação"
        title="Solicitar cotação técnica"
        subtitle={DESCRIPTION}
        crumbs={[{ label: "Início", to: "/" }, { label: "Cotação" }]}
      />

      <section className="section-y">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <form
              noValidate
              className="space-y-9"
              onSubmit={async (event) => {
                event.preventDefault();
                const selected = products
                  .filter((product) => items.includes(product.id))
                  .map((product) => ({ id: product.id, name: product.name, sku: product.technical_data.sku ?? null }));
                const ok = await submit({ institution, contact, email, phone, city, notes }, { items: selected });
                if (ok) {
                  setInstitution("");
                  setContact("");
                  setEmail("");
                  setPhone("");
                  setCity("");
                  setItems([]);
                  setNotes("");
                }
              }}
            >
              <fieldset className="space-y-5">
                <legend className="text-sm font-semibold text-ink-950">1. Identificação</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField
                    label="Instituição"
                    required
                    maxLength={160}
                    error={errors["institution"]}
                    value={institution}
                    onChange={(v) => { setInstitution(v); clearError("institution"); }}
                    placeholder="Hemocentro, hospital, laboratório ou centro de pesquisa"
                  />
                  <TextField label="Responsável" required maxLength={120} error={errors["contact"]} value={contact} onChange={(v) => { setContact(v); clearError("contact"); }} />
                  <TextField label="E-mail" type="email" required maxLength={160} error={errors["email"]} value={email} onChange={(v) => { setEmail(v); clearError("email"); }} />
                  <TextField label="Telefone" type="tel" maxLength={20} error={errors["phone"]} value={phone} onChange={(v) => { setPhone(v); clearError("phone"); }} />
                  <TextField label="Cidade / UF" maxLength={120} error={errors["city"]} value={city} onChange={(v) => { setCity(v); clearError("city"); }} />
                </div>
              </fieldset>

              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold text-ink-950">
                  2. Itens de interesse
                  <span className="ml-2 font-normal text-ink-600">({items.length} selecionados)</span>
                </legend>
                <div className="max-h-80 overflow-y-auto rounded-xl border divide-y">
                  {products.map((product) => (
                    <label
                      key={product.id}
                      className="flex cursor-pointer items-start gap-3 px-4 py-3 text-sm transition-colors duration-[var(--duration-fast)] hover:bg-surface"
                    >
                      <input
                        type="checkbox"
                        checked={items.includes(product.id)}
                        onChange={() => toggleItem(product.id)}
                        className="mt-1 size-4 accent-[var(--red-600)]"
                      />
                      <span>
                        <span className="block font-medium text-ink-950">{product.name}</span>
                        <span className="mt-0.5 block font-mono text-[0.7rem] text-ink-600">
                          {product.technical_data.sku ?? product.family} ·{" "}
                          {product.technical_data.presentation ?? "apresentação a confirmar"}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-5">
                <legend className="text-sm font-semibold text-ink-950">3. Detalhes</legend>
                <TextArea
                  label="Volume estimado e observações"
                  maxLength={4000}
                  error={errors["notes"]}
                  value={notes}
                  onChange={(v) => { setNotes(v); clearError("notes"); }}
                  hint="Informe quantidades por apresentação, periodicidade de consumo e exigências de entrega."
                />
              </fieldset>

              <FormStatus phase={phase} />
              <Button type="submit" size="lg" disabled={phase === "submitting"} aria-busy={phase === "submitting"}>
                {phase === "submitting" ? "Enviando…" : "Enviar solicitação"}
                <ArrowRight />
              </Button>
              <p className="text-sm text-ink-600">Envio online ainda não ativado. Para solicitar cotação, ligue (31) 3488-1871. Os dados preenchidos não serão transmitidos.</p>
            </form>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <EvidenceNote>
              Preços, prazos e condições comerciais serão informados pela equipe da ImunoScan após o
              recebimento da solicitação.
            </EvidenceNote>
          </aside>
        </div>
      </section>
    </>
  );
}
