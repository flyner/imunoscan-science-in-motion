import { createFileRoute } from "@tanstack/react-router";
import { project } from "@/lib/content";
import { PageHero } from "@/components/page/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Agglutination } from "@/components/brand/Agglutination";

const TITLE = "Quem somos — ImunoScan";
const DESCRIPTION =
  "A Scan Diagnóstica Indústria e Comércio Ltda. – IMUNOSCAN é uma empresa de biotecnologia dedicada ao desenvolvimento e à fabricação de produtos para imuno-hematologia.";

const TEXT_1 =
  "A Scan Diagnóstica Indústria e Comércio Ltda. – IMUNOSCAN é uma empresa de biotecnologia fundada em agosto de 2013 por profissionais com experiência nos segmentos de diagnóstico laboratorial e pesquisa científica, dedicada ao desenvolvimento e à fabricação de produtos para imuno-hematologia. Nossa unidade fabril está localizada em São José da Lapa, Minas Gerais, na Região Metropolitana de Belo Horizonte, próxima ao Aeroporto Internacional de Confins.";

const TEXT_2 =
  "Contamos com uma equipe multidisciplinar, formada por farmacêuticos e biomédicos especialistas em imuno-hematologia, com sólida experiência nas diferentes áreas do diagnóstico laboratorial e da pesquisa aplicada. A IMUNOSCAN possui regularização junto aos órgãos regulatórios competentes e conta com Alvará Sanitário emitido pela Vigilância Sanitária do Estado de Minas Gerais, além de Certificação de Boas Práticas de Fabricação e Controle emitida pela ANVISA. Nosso compromisso é oferecer produtos de qualidade assegurada, aliados à assessoria científica e à educação continuada em imuno-hematologia, contribuindo para o aprimoramento das práticas laboratoriais e da medicina transfusional.";

export const Route = createFileRoute("/a-imunoscan")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: project.name,
          legalName: "Scan Diagnóstica Indústria e Comércio Ltda.",
          foundingDate: "2013-08",
          description: DESCRIPTION,
        }),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="Diagnóstico imuno-hematológico"
        title="Quem somos"
        crumbs={[{ label: "Início", to: "/" }, { label: "Quem somos" }]}
      />

      <section className="section-y">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
          <div className="prose-tech measure space-y-5 text-base leading-relaxed text-ink-800">
            <p>{TEXT_1}</p>
            <p>{TEXT_2}</p>
          </div>
          <Reveal delay={80}>
            <Agglutination />
          </Reveal>
        </div>
      </section>
    </>
  );
}
