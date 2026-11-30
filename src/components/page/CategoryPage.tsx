import type { ProductLine } from "@/data/product-lines";
import { lineProducts } from "@/lib/content";
import { PageHero } from "./PageHero";
import { LineProductCard } from "@/components/products/Cards";
import { ArrowRight, ButtonLink } from "@/components/ui/brand-button";

/** Padrão compartilhado das cinco páginas de linhas de produtos. */
export function LinePage({ line }: { line: ProductLine }) {
  const items = lineProducts(line);
  const isRedCells = line.slug === "hemacias-teste";

  return (
    <>
      <PageHero
        eyebrow="Linha de Produtos"
        title={line.title}
        subtitle={line.description}
        crumbs={[
          { label: "Início", to: "/" },
          { label: "Produtos", to: "/produtos" },
          { label: line.name },
        ]}
        actions={
          isRedCells ? (
            <ButtonLink to="/cronograma-hemacias-teste">
              Solicitar cronograma de remessas periódicas
              <ArrowRight />
            </ButtonLink>
          ) : undefined
        }
      />

      <section className="section-y-sm">
        <div className="shell">
          {line.complement && <p className="prose-tech mb-10 max-w-3xl text-base">{line.complement}</p>}
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-600">
            Reagentes da linha ({items.length})
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {items.map((product, index) => (
              <LineProductCard key={product.id} product={product} index={index} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function PageNotFound({ label }: { label: string }) {
  return (
    <section className="shell section-y">
      <h1 className="text-2xl font-semibold text-ink-950">{label} não encontrada</h1>
      <p className="prose-tech mt-3 text-sm">
        O endereço solicitado não corresponde a nenhum conteúdo do catálogo.
      </p>
      <ButtonLink to="/produtos" className="mt-6">
        Ver produtos
        <ArrowRight />
      </ButtonLink>
    </section>
  );
}
