/**
 * As cinco linhas de produtos públicas da ImunoScan.
 * Textos aprovados pelo cliente; a associação de produtos vem das páginas
 * de catálogo existentes em content.json (sem duplicar cadastros).
 */
export type ProductLine = {
  slug: string;
  /** Nome curto da linha (cards, rodapé, breadcrumbs). */
  name: string;
  /** Título da página da linha. */
  title: string;
  description: string;
  /** Texto complementar exibido abaixo da introdução, quando houver. */
  complement?: string;
  /** Páginas de catálogo cujos produtos compõem a linha, na ordem. */
  sourcePages: string[];
  /** Slugs antigos que redirecionam para esta linha. */
  legacySlugs: string[];
};

export const productLines: ProductLine[] = [
  {
    slug: "tipagem-sanguinea",
    name: "Fenotipagem eritrocitária",
    title: "Reagentes para fenotipagem eritrocitária",
    description:
      "Reagentes desenvolvidos para a identificação de antígenos eritrocitários dos principais sistemas de grupos sanguíneos, com especificidade e desempenho criteriosamente avaliados.",
    sourcePages: ["sistema-abo", "sistema-rh", "outros-sistemas-eritrocitarios"],
    legacySlugs: ["sistema-abo", "sistema-rh", "outros-sistemas-eritrocitarios"],
  },
  {
    slug: "hemacias-teste",
    name: "Hemácias-teste",
    title: "Hemácias-teste",
    description:
      "Suspensões padronizadas de hemácias humanas, fenotipadas para aplicação na prova reversa do sistema ABO, na pesquisa de anticorpos irregulares (PAI) e na identificação de anticorpos irregulares (IAI).",
    complement:
      "Painéis celulares desenvolvidos nas concentrações de 0,8% (para aglutinação em colunas) e 3% (para tubos e microplacas), formulados em solução preservante para máxima conservação antigênica.",
    sourcePages: ["hemacias-teste"],
    legacySlugs: ["prova-reversa-abo", "pesquisa-identificacao-anticorpos"],
  },
  {
    slug: "antiglobulina-humana",
    name: "Antiglobulina Humana (Soro de Coombs)",
    title: "Antiglobulina Humana (Soro de Coombs)",
    description:
      "Reagentes utilizados para identificar a sensibilização eritrocitária por anticorpos IgG e/ou frações do sistema complemento, por meio de reações de antiglobulina.",
    sourcePages: ["antiglobulina-humana"],
    legacySlugs: [],
  },
  {
    slug: "potencializadores-solucoes",
    name: "Potencializadores",
    title: "Soluções potencializadoras",
    description:
      "Soluções potencializadoras, incluindo solução de baixa força iônica (LISS), polietilenoglicol (PEG) e albumina bovina a 22%, utilizadas para otimizar as reações antígeno-anticorpo, reduzindo o tempo de incubação, e favorecer a detecção de anticorpos antieritrocitários.",
    sourcePages: ["potencializadores-solucoes"],
    legacySlugs: [],
  },
  {
    slug: "controles-imuno-hematologia",
    name: "Controle de Qualidade",
    title: "Controles de Qualidade Internos",
    description:
      "Reagentes destinados ao controle de qualidade interno e à verificação do desempenho de métodos imuno-hematológicos, contribuindo para a confiabilidade dos resultados.",
    sourcePages: ["controles-imuno-hematologia"],
    legacySlugs: [],
  },
];

export const CATALOG_INTRO =
  "A medicina transfusional, a imuno-hematologia diagnóstica e a investigação imuno-hematológica da relação materno-fetal exigem reagentes de qualidade, com desempenho, especificidade e reprodutibilidade comprovados. Nossos reagentes são desenvolvidos em conformidade com os requisitos regulatórios aplicáveis e com padrões de qualidade reconhecidos, contribuindo para a confiabilidade dos resultados laboratoriais e para a segurança dos processos transfusionais e do acompanhamento da incompatibilidade materno-fetal.";
