import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/content";
import { PageHero } from "@/components/page/PageHero";
import { EvidenceNote } from "@/components/page/Blocks";
import { Button, ArrowRight } from "@/components/ui/brand-button";
import { TextArea, TextField } from "@/components/ui/Field";
import { Erythrocyte } from "@/components/brand/Erythrocyte";
import { Reveal } from "@/components/motion/Reveal";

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
  const [sent, setSent] = useState(false);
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
          {sent ? (
            <Reveal>
              <div className="rounded-2xl border bg-surface p-8">
                <div className="flex items-center gap-3">
                  <Erythrocyte size={34} />
                  <h2 className="text-xl font-semibold text-ink-950">Envio online ainda não ativado</h2>
                </div>
                <p className="prose-tech mt-4 text-sm">
                  O envio pelo site ainda não está ativo e os dados não foram transmitidos. Para concluir,
                  entre em contato pelo telefone{" "}
                  <a href="tel:+553134881871" className="font-semibold text-blue-700 hover:underline">
                    (31) 3488-1871
                  </a>
                  .
                </p>
                <ul className="mt-6 space-y-1.5 text-sm text-ink-800">
                  <li>Instituição: {institution || "—"}</li>
                  <li>Responsável: {contact || "—"}</li>
                  <li>Itens selecionados: {items.length}</li>
                </ul>
                <Button variant="secondary" className="mt-8" onClick={() => setSent(false)}>
                  Revisar solicitação
                </Button>
              </div>
            </Reveal>
          ) : (
            <form
              className="space-y-9"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <fieldset className="space-y-5">
                <legend className="text-sm font-semibold text-ink-950">1. Identificação</legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <TextField
                    label="Instituição"
                    required
                    value={institution}
                    onChange={setInstitution}
                    placeholder="Hemocentro, hospital, laboratório ou centro de pesquisa"
                  />
                  <TextField label="Responsável" required value={contact} onChange={setContact} />
                  <TextField label="E-mail" type="email" required value={email} onChange={setEmail} />
                  <TextField label="Telefone" value={phone} onChange={setPhone} />
                  <TextField label="Cidade / UF" value={city} onChange={setCity} />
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
                  value={notes}
                  onChange={setNotes}
                  hint="Informe quantidades por apresentação, periodicidade de consumo e exigências de entrega."
                />
              </fieldset>

              <Button type="submit" size="lg">
                Enviar solicitação
                <ArrowRight />
              </Button>
              <p className="text-sm text-ink-600">Envio online ainda não ativado. Para solicitar cotação, ligue (31) 3488-1871. Os dados preenchidos não serão transmitidos.</p>
            </form>
          )}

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
