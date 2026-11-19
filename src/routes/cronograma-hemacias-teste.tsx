import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page/PageHero";
import { ArrowRight, Button } from "@/components/ui/brand-button";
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
  const [submitted, setSubmitted] = useState(false);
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
          {submitted ? (
            <div role="status" className="rounded-2xl border bg-surface p-8">
              <h2 className="text-xl font-semibold text-ink-950">Envio online ainda não ativado</h2>
              <p className="prose-tech mt-4 text-sm">
                O envio desta solicitação pelo site ainda não está ativo e os dados não foram
                transmitidos. Para solicitar o cronograma, entre em contato pelo telefone{" "}
                <a href="tel:+553134881871" className="font-semibold text-blue-700 hover:underline">
                  (31) 3488-1871
                </a>
                .
              </p>
              <Button variant="secondary" className="mt-8" onClick={() => setSubmitted(false)}>
                Voltar ao formulário
              </Button>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Nome do solicitante" required value={name} onChange={setName} />
                <TextField label="Instituição" required value={institution} onChange={setInstitution} />
                <TextField label="E-mail" type="email" required value={email} onChange={setEmail} />
                <TextField label="Telefone" type="tel" required value={phone} onChange={setPhone} />
              </div>
              <TextArea label="Observações (opcional)" value={notes} onChange={setNotes} rows={5} />
              <Button type="submit" size="lg">
                Enviar solicitação de cronograma
                <ArrowRight />
              </Button>
              <p className="text-sm text-ink-600">Envio online ainda não ativado. Para solicitar o cronograma, ligue (31) 3488-1871. Os dados preenchidos não serão transmitidos.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
