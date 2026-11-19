import raw from "@/data/content.json";
import { productLines, type ProductLine } from "@/data/product-lines";

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type Section = {
  id: string;
  title: string;
  content: string;
  format?: string;
};

export type Faq = { question: string; answer: string };

export type PageContent = {
  id: string;
  parent_id: string | null;
  title: string;
  slug: string;
  page_type: string;
  publication_scope?: string;
  public_content: {
    title: string;
    subtitle?: string;
    short_description?: string;
    introduction?: string;
    sections?: Section[];
    faq?: Faq[];
    cta?: { primary?: string; secondary?: string };
  };
  technical_data: {
    applications?: string[];
    methodologies?: string[];
    product_types?: string[];
    related_pages?: string[];
  };
  products: string[];
  source_ids: string[];
};

export type ProductDoc = {
  title: string;
  type: string;
  filename: string;
  url: string;
  valid_until?: string;
};

/** "2026-11-23" -> "23/11/2026" */
export function formatValidity(date?: string): string | undefined {
  if (!date) return undefined;
  const [y, m, d] = date.split("-");
  return `Válido até ${d}/${m}/${y}`;
}

export type ProductMedia = {
  primary_image: string;
  product_image: string | null;
  fallback_image: string;
  image_status: "individual" | "fallback";
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  family: string;
  category: string;
  public_content: {
    short_description: string;
    description: string;
    applications: string[];
  };
  technical_data: {
    sku?: string;
    presentation?: string;
    concentration?: string;
    methodology?: string[];
    storage?: string;
    anvisa?: string;
  };
  media: ProductMedia;
  documents: ProductDoc[];
  /** Campos sem conteúdo atual confirmado pela ImunoScan. */
  pending_fields: string[];
  confidence: string;
  source_ids: string[];
  evidence_status?: string;
  current_commercial_status?: string;
};

export type Source = {
  source_id: string;
  organization: string;
  title: string;
  url: string;
  source_type: string;
  supports: string[];
};

type Db = {
  project: {
    name: string;
    legal_entity: string;
    language: string;
    version: string;
    target_audience: string;
    validation_status: string;
    validation_note: string;
  };
  research: {
    methodology: string;
    benchmarks: { id: string; name: string; segment: string; country: string }[];
    sources: Source[];
  };
  pages: PageContent[];
  products: Product[];
  pending_imunoscan: { question: string; reason: string; priority: string }[];
  quality_report: Record<string, unknown>;
};

const db = raw as unknown as Db;

export const project = db.project;
export const research = db.research;
export const pages = db.pages;
/** Placeholder text from the migration is internal; never shown to visitors. */
const isPlaceholder = (text?: string) => !text || /em atualiza[çc][ãa]o/i.test(text);

export const products: Product[] = db.products.map((product) => ({
  ...product,
  public_content: {
    ...product.public_content,
    short_description: isPlaceholder(product.public_content.short_description)
      ? ""
      : product.public_content.short_description,
    description: isPlaceholder(product.public_content.description)
      ? ""
      : product.public_content.description,
  },
}));
export const pendingQuestions = db.pending_imunoscan;

/* ------------------------------------------------------------------ */
/* Slugs e acessos                                                     */
/* ------------------------------------------------------------------ */

export const DIAGNOSTIC_HUB = "diagnostico-imuno-hematologia";
export const LIFE_SCIENCES_HUB = "pesquisa-life-sciences";

const HUB_IDS = {
  diagnostico: "PAGE-HUB-DIAGNOSTICO",
  lifeSciences: "PAGE-HUB-LIFESCIENCES",
} as const;

export function productSlug(product: Product): string {
  return product.slug;
}

const productBySlug = new Map(products.map((p) => [productSlug(p), p]));
const productById = new Map(products.map((p) => [p.id, p]));
const pageById = new Map(pages.map((p) => [p.id, p]));
const pageBySlug = new Map(pages.map((p) => [p.slug, p]));

export const getProduct = (slug: string) => productBySlug.get(slug);
export const getProductById = (id: string) => productById.get(id);
export const getPage = (slug: string) => pageBySlug.get(slug);
export const getPageById = (id: string) => pageById.get(id);

export const diagnosticHub = pageById.get(HUB_IDS.diagnostico)!;
export const lifeSciencesHub = pageById.get(HUB_IDS.lifeSciences)!;

function rootOf(page: PageContent): PageContent {
  let current = page;
  while (current.parent_id) {
    const parent = pageById.get(current.parent_id);
    if (!parent) break;
    current = parent;
  }
  return current;
}

export const isLifeSciences = (page: PageContent) =>
  rootOf(page).id === HUB_IDS.lifeSciences;

export const childrenOf = (id: string) => pages.filter((p) => p.parent_id === id);

export const diagnosticCategories = childrenOf(HUB_IDS.diagnostico);
export const lifeSciencesCategories = childrenOf(HUB_IDS.lifeSciences);

/** Caminho hierárquico da página, do hub até ela. */
export function pageTrail(page: PageContent): PageContent[] {
  const trail: PageContent[] = [page];
  let current = page;
  while (current.parent_id) {
    const parent = pageById.get(current.parent_id);
    if (!parent) break;
    trail.unshift(parent);
    current = parent;
  }
  return trail;
}

/** Rota de uma página de catálogo. */
export function pagePath(page: PageContent): string {
  if (page.id === HUB_IDS.diagnostico) return `/${DIAGNOSTIC_HUB}`;
  if (page.id === HUB_IDS.lifeSciences) return "/life-sciences";
  return isLifeSciences(page) ? `/life-sciences/${page.slug}` : `/produtos/${page.slug}`;
}

export const productsOfPage = (page: PageContent): Product[] =>
  page.products.map((id) => productById.get(id)).filter((p): p is Product => Boolean(p));

/** Todas as páginas em que o produto aparece. */
export function pagesOfProduct(product: Product): PageContent[] {
  return pages.filter((p) => p.products.includes(product.id));
}

/** Página mais específica (maior profundidade) que contém o produto. */
export function primaryPageOfProduct(product: Product): PageContent | undefined {
  const candidates = pagesOfProduct(product).filter((p) => p.page_type !== "aplicacao");
  return candidates.sort((a, b) => pageTrail(b).length - pageTrail(a).length)[0];
}

/** Relacionados: mesma categoria declarada no JSON, no máximo 3. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const sameFamily = products.filter(
    (p) => p.id !== product.id && p.family === product.family && !sameCategory.includes(p),
  );
  return [...sameCategory, ...sameFamily].slice(0, limit);
}

export const productFamilies = Array.from(new Set(products.map((p) => p.family))).sort();

export const methodologies = Array.from(
  new Set(products.flatMap((p) => p.technical_data.methodology ?? [])),
).sort();

export function productsByMethodology(method: string): Product[] {
  return products.filter((p) => (p.technical_data.methodology ?? []).includes(method));
}

/* ------------------------------------------------------------------ */
/* Documentação técnica                                                */
/* ------------------------------------------------------------------ */

export type DocumentEntry = {
  id: string;
  title: string;
  type: string;
  filename: string;
  url: string;
  valid_until?: string | undefined;
  product: Product;
  category: string;
  family: string;
  sku?: string | undefined;
};

export const documents: DocumentEntry[] = products.flatMap((product) =>
  product.documents.map((doc, index) => ({
    id: `${product.id}-${index}`,
    title: doc.title,
    type: doc.type,
    filename: doc.filename,
    url: doc.url,
    valid_until: doc.valid_until,
    product,
    category: product.category,
    family: product.family,
    sku: product.technical_data.sku,
  })),
);

export const documentTypes = Array.from(new Set(documents.map((d) => d.type))).sort();

/* ------------------------------------------------------------------ */
/* Linhas de produtos                                                  */
/* ------------------------------------------------------------------ */

export function lineProducts(line: ProductLine): Product[] {
  const seen = new Set<string>();
  const list: Product[] = [];
  for (const slug of line.sourcePages) {
    const page = pageBySlug.get(slug);
    if (!page) continue;
    for (const product of productsOfPage(page)) {
      if (seen.has(product.id)) continue;
      seen.add(product.id);
      list.push(product);
    }
  }
  return list;
}

export const getLine = (slug: string) => productLines.find((line) => line.slug === slug);
export const lineForLegacySlug = (slug: string) =>
  productLines.find((line) => line.legacySlugs.includes(slug));

/** Linhas em que o produto aparece (um mesmo cadastro pode estar em mais de uma). */
export const linesOfProduct = (product: Product) =>
  productLines.filter((line) => lineProducts(line).some((p) => p.id === product.id));

/** Lote declarado no título do diagrama ("Diagrama de hemácias — lote 121126"). */
export function documentLot(doc: ProductDoc): string | undefined {
  return /lote\s+([\w-]+)/i.exec(doc.title)?.[1];
}
