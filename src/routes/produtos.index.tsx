import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page/PageHero";
import { LineCard } from "@/components/products/Cards";
import { catalogCover } from "@/data/catalog-media";
import { CATALOG_INTRO, productLines } from "@/data/product-lines";

const TITLE = "Produtos — Soluções em Imuno-hematologia | ImunoScan";
const DESCRIPTION =
  "Linhas de reagentes ImunoScan: fenotipagem eritrocitária, hemácias-teste, antiglobulina humana (soro de Coombs), potencializadores e controle de qualidade.";

export const Route = createFileRoute("/produtos/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://imunoscan.netlify.app/produtos" }],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Produtos"
        title="Soluções em Imuno-hematologia"
        intro={CATALOG_INTRO}
        crumbs={[{ label: "Início", to: "/" }, { label: "Produtos" }]}
        aside={
          <figure className="bg-card p-4 md:p-6">
            <div className="aspect-[4/3] w-full">
              <img
                src={catalogCover.src}
                alt={catalogCover.alt}
                fetchPriority="high"
                className="h-full w-full object-contain"
              />
            </div>
          </figure>
        }
      />

      <section className="section-y">
        <div className="shell">
          <h2 className="sr-only">Linhas de produtos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {productLines.map((line, index) => (
              <LineCard key={line.slug} line={line} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
