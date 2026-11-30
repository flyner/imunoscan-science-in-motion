import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page/PageHero";
import { LINK_GROUPS, activeLinks } from "@/data/links";

const TITLE = "Links — ImunoScan";
const DESCRIPTION =
  "Revistas científicas, legislação brasileira e instituições de referência em medicina transfusional e imuno-hematologia.";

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
          {LINK_GROUPS.map((group) => (
            <div key={group.id}>
              <h2 className="text-lg font-semibold text-ink-950">{group.title}</h2>
              <ul className="mt-4 divide-y border-y">
                {activeLinks(group.id).map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-4 py-3.5 text-sm font-medium text-ink-800 transition-colors duration-[var(--duration-fast)] hover:text-blue-700"
                    >
                      <span>{link.title}</span>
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
