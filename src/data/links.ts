/**
 * Cadastro centralizado dos links da página "Links".
 * Para adicionar, editar, ocultar ou reordenar um item, altere apenas este arquivo.
 * Veja docs/manutencao-links-e-formularios.md.
 */
export type LinkGroupId = "revistas" | "legislacao" | "instituicoes";

export type LinkEntry = {
  /** Identificador único e estável. */
  id: string;
  group: LinkGroupId;
  /** Título exibido. */
  title: string;
  /** Endereço externo (abre em nova aba). */
  url: string;
  /** Ordem de exibição dentro do grupo (menor primeiro). */
  order: number;
  /** false oculta o item do site sem apagar o registro. */
  active: boolean;
  /** Campos opcionais para artigos científicos — preencher só quando conhecidos. */
  authors?: string;
  journal?: string;
  publishedAt?: string;
  doi?: string;
  summary?: string;
};

export const LINK_GROUPS: { id: LinkGroupId; title: string }[] = [
  { id: "revistas", title: "Revistas científicas e publicações" },
  { id: "legislacao", title: "Legislação e Regulamentação Brasileira" },
  { id: "instituicoes", title: "Instituições" },
];

export const LINKS: LinkEntry[] = [
  { id: "vox-sanguinis", group: "revistas", title: "Vox Sanguinis", url: "https://onlinelibrary.wiley.com/journal/14230410", order: 10, active: true },
  { id: "transfusion", group: "revistas", title: "Transfusion", url: "https://onlinelibrary.wiley.com/journal/15372995", order: 20, active: true },
  { id: "htct", group: "revistas", title: "Hematology, Transfusion and Cell Therapy", url: "https://www.htct.com.br/", order: 30, active: true },
  { id: "transfusion-medicine", group: "revistas", title: "Transfusion Medicine", url: "https://onlinelibrary.wiley.com/journal/13653148", order: 40, active: true },
  {
    id: "daratumumab-interference",
    group: "revistas",
    title: "Resolving the daratumumab interference with blood compatibility testing",
    url: "https://onlinelibrary.wiley.com/doi/10.1111/trf.13069",
    doi: "10.1111/trf.13069",
    order: 50,
    active: true,
  },
  {
    id: "portaria-consolidacao-5-2017",
    group: "legislacao",
    title: "Portaria de Consolidação GM/MS nº 5/2017",
    url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-pessoa-com-deficiencia/legislacao/portaria-de-consolidacao-no-05-de-28-de-setembro-de-2017.pdf/view",
    order: 10,
    active: true,
  },
  {
    id: "portaria-11685-2026",
    group: "legislacao",
    title: "Portaria GM/MS nº 11.685/2026",
    url: "https://www.in.gov.br/web/dou/-/portaria-gm/ms-n-11.685-de-2-de-julho-de-2026-716746858",
    order: 20,
    active: true,
  },
  { id: "isbt", group: "instituicoes", title: "ISBT", url: "https://www.isbtweb.org/", order: 10, active: true },
  { id: "aabb", group: "instituicoes", title: "AABB", url: "https://www.aabb.org/", order: 20, active: true },
  { id: "abhh", group: "instituicoes", title: "ABHH", url: "https://www.abhhoficial.com.br/", order: 30, active: true },
];

/** Itens ativos de um grupo, na ordem de exibição. */
export function activeLinks(group: LinkGroupId): LinkEntry[] {
  return LINKS.filter((l) => l.group === group && l.active).sort((a, b) => a.order - b.order);
}
