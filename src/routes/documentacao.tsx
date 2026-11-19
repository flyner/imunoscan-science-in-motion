import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page/PageHero";

const TITLE = "Informações técnicas — Material educacional | ImunoScan";
const DESCRIPTION = "Material de apoio educacional em imuno-hematologia disponibilizado pela ImunoScan.";

/** Materiais educacionais com arquivo real publicado em /public/documentos. */
const EDUCATIONAL = [
  {
    title: "Apostila de Imuno-hematologia Básica",
    url: "/documentos/apostila/Imunohematologia%20Basica.pdf",
    size: "PDF com aproximadamente 52 MB",
  },
];

export const Route = createFileRoute("/documentacao")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://imunoscan.netlify.app/documentacao" }],
  }),
  component: Documentation,
});

function Documentation() {
  return (
    <>
      <PageHero
        eyebrow="Informações técnicas"
        title="Material Educacional"
        subtitle={DESCRIPTION}
        crumbs={[{ label: "Início", to: "/" }, { label: "Informações técnicas" }]}
        tone="blue"
      />

      <section className="section-y">
        <div className="shell">
          <h2 className="sr-only">Materiais disponíveis</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {EDUCATIONAL.map((item) => (
              <li key={item.url} className="flex flex-col rounded-xl border bg-surface p-6">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-blue-600">
                  Material educacional
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink-950">{item.title}</h3>
                <p className="mt-1 text-xs text-ink-600">{item.size}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-10 w-fit items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-colors duration-[var(--duration-fast)] hover:bg-blue-700"
                >
                  Abrir material<span className="sr-only"> (PDF, abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
