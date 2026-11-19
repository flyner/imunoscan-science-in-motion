import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page/PageHero";

const TITLE = "Links — ImunoScan";
const DESCRIPTION =
  "Revistas científicas, legislação brasileira e instituições de referência em medicina transfusional e imuno-hematologia.";

/** Recursos externos aprovados pelo cliente. */
const GROUPS = [
  {
    title: "Revistas científicas e publicações",
    links: [
      { name: "Vox Sanguinis", url: "https://onlinelibrary.wiley.com/journal/14230410" },
      { name: "Transfusion", url: "https://onlinelibrary.wiley.com/journal/15372995" },
      { name: "Hematology, Transfusion and Cell Therapy", url: "https://www.htct.com.br/" },
      { name: "Transfusion Medicine", url: "https://onlinelibrary.wiley.com/journal/13653148" },
      {
        name: "Resolving the daratumumab interference with blood compatibility testing",
        url: "https://onlinelibrary.wiley.com/doi/10.1111/trf.13069",
      },
    ],
  },
  {
    title: "Legislação e Regulamentação Brasileira",
    links: [
      {
        name: "Portaria de Consolidação GM/MS nº 5/2017",
        url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-pessoa-com-deficiencia/legislacao/portaria-de-consolidacao-no-05-de-28-de-setembro-de-2017.pdf/view",
      },
      {
        name: "Portaria GM/MS nº 11.685/2026",
        url: "https://www.in.gov.br/web/dou/-/portaria-gm/ms-n-11.685-de-2-de-julho-de-2026-716746858",
      },
    ],
  },
  {
    title: "Instituições",
    links: [
      { name: "ISBT", url: "https://www.isbtweb.org/" },
      { name: "AABB", url: "https://www.aabb.org/" },
      { name: "ABHH", url: "https://www.abhhoficial.com.br/" },
    ],
  },
];

export const Route = createFileRoute("/links")({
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
  component: LinksPage,
});

function LinksPage() {
  return (
    <>
      <PageHero
        eyebrow="Links"
        title="Links de referência"
        subtitle={DESCRIPTION}
        crumbs={[{ label: "Início", to: "/" }, { label: "Links" }]}
        tone="blue"
      />
      <section className="section-y">
        <div className="shell grid gap-10 lg:grid-cols-3">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="text-lg font-semibold text-ink-950">{group.title}</h2>
              <ul className="mt-4 divide-y border-y">
                {group.links.map((link) => (
                  <li key={link.url}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 py-3.5 text-sm font-medium text-ink-800 transition-colors duration-[var(--duration-fast)] hover:text-blue-700"
                    >
                      <span>{link.name}</span>
                      <span aria-hidden="true" className="mt-0.5 text-ink-600 group-hover:text-blue-700">
                        ↗
                      </span>
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
