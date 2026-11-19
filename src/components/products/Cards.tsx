import {
  type Product,
  documentLot,
  formatValidity,
  linesOfProduct,
  productSlug,
} from "@/lib/content";
import type { ProductLine } from "@/data/product-lines";
import { AppLink } from "@/components/ui/AppLink";
import { ArrowRight } from "@/components/ui/brand-button";
import { Erythrocyte } from "@/components/brand/Erythrocyte";
import { Reveal } from "@/components/motion/Reveal";

export function LineCard({ line, index = 0 }: { line: ProductLine; index?: number }) {
  return (
    <Reveal delay={index * 55}>
      <AppLink
        to={`/produtos/${line.slug}`}
        className="card-lift group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card p-6"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-8">
          <Erythrocyte size={92} tilt={-16} opacity={0.12} />
        </div>
        <h3 className="relative text-lg font-semibold leading-snug text-ink-950">{line.name}</h3>
        <p className="relative mt-3 line-clamp-4 text-sm leading-relaxed text-ink-600">{line.description}</p>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-blue-700">
          Ver produtos
          <ArrowRight />
        </span>
      </AppLink>
    </Reveal>
  );
}

/** Item de reagente nas páginas de linha: foto, dados confirmados e documentos reais. */
export function LineProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const ifu = product.documents.filter((doc) => doc.type === "Instrução de uso");
  const sds = product.documents.filter((doc) => doc.type === "FDS");
  const diagrams = product.documents.filter((doc) => doc.type === "Diagrama de hemácias");

  return (
    <Reveal as="li" delay={(index % 6) * 45} className="flex flex-col rounded-xl border bg-card p-5">
      <div className="flex gap-5">
        <AppLink
          to={`/produto/${productSlug(product)}`}
          className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-lg border bg-card sm:size-32"
          aria-label={`Ficha de ${product.name}`}
        >
          <img
            src={product.media.primary_image}
            alt={product.media.alt}
            loading="lazy"
            className="h-full w-full object-contain p-2"
          />
        </AppLink>
        <div className="min-w-0">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-red-600">{product.family}</p>
          <h3 className="mt-1.5 text-[1.02rem] font-semibold leading-snug text-ink-950">
            <AppLink to={`/produto/${productSlug(product)}`} className="hover:text-blue-700">
              {product.name}
            </AppLink>
          </h3>
          <dl className="mt-2 space-y-0.5 text-xs text-ink-600">
            {product.technical_data.sku && (
              <div className="flex gap-1.5">
                <dt>Código:</dt>
                <dd className="font-mono text-ink-800">{product.technical_data.sku}</dd>
              </div>
            )}
            {product.technical_data.presentation && (
              <div className="flex gap-1.5">
                <dt>Apresentação:</dt>
                <dd className="text-ink-800">{product.technical_data.presentation}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {(ifu.length > 0 || sds.length > 0) && (
        <div className="mt-5 flex flex-wrap gap-2">
          {ifu.map((doc) => (
            <DocLink key={doc.url} href={doc.url} label="Instrução de uso" />
          ))}
          {sds.map((doc) => (
            <DocLink key={doc.url} href={doc.url} label="FDS" />
          ))}
        </div>
      )}

      {diagrams.length > 0 && (
        <div className="mt-4 border-t pt-4">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-600">
            Diagramas de hemácias por lote
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {diagrams.map((doc) => {
              const lot = documentLot(doc);
              const validity = formatValidity(doc.valid_until);
              return (
                <li key={doc.url}>
                  <DocLink
                    href={doc.url}
                    label={lot ? `Lote ${lot}` : doc.title}
                    detail={validity}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <AppLink
        to={`/produto/${productSlug(product)}`}
        className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-700"
      >
        Ficha do produto
        <ArrowRight />
      </AppLink>
    </Reveal>
  );
}

function DocLink({ href, label, detail }: { href: string; label: string; detail?: string | undefined }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-blue-600 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors duration-[var(--duration-fast)] hover:bg-blue-600 hover:text-white"
    >
      {label}
      {detail && <span className="font-normal opacity-80">· {detail}</span>}
      <span className="sr-only"> (PDF, abre em nova aba)</span>
    </a>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const line = linesOfProduct(product)[0];

  return (
    <Reveal delay={index * 50}>
      <AppLink
        to={`/produto/${productSlug(product)}`}
        className="card-lift group flex h-full flex-col rounded-xl border bg-card p-5"
      >
        <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-lg bg-card">
          <img
            src={product.media.primary_image}
            alt={product.media.alt}
            loading="lazy"
            className="h-full w-full object-contain p-5"
          />
          {product.media.image_status === "fallback" && (
            <span className="absolute bottom-2 left-2 rounded-sm border bg-card px-2 py-1 text-xs text-ink-600">
              Imagem da linha
            </span>
          )}
        </div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-red-600">
            {product.family}
          </span>
          {product.technical_data.sku && (
            <span className="font-mono text-[0.7rem] text-ink-600">{product.technical_data.sku}</span>
          )}
        </div>
        <h3 className="mt-3 text-[1.02rem] font-semibold leading-snug text-ink-950">{product.name}</h3>
        {product.public_content.short_description && (
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-600">
            {product.public_content.short_description}
          </p>
        )}
        <div className="mt-auto pt-5">
          {line && <p className="text-xs text-ink-600">{line.name}</p>}
          <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
            Ficha técnica
            <ArrowRight />
          </span>
        </div>
      </AppLink>
    </Reveal>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (!products.length) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
