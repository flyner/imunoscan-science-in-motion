import { createFileRoute } from "@tanstack/react-router";
import { RbcField } from "@/components/brand/RbcField";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, ButtonLink } from "@/components/ui/brand-button";

const TITLE = "ImunoScan — Precisão no diagnóstico imuno-hematológico";
const DESCRIPTION =
  "Reagentes destinados à fenotipagem eritrocitária e à pesquisa e identificação de anticorpos irregulares, atendendo às demandas da medicina transfusional e da investigação imuno-hematológica da relação materno-fetal.";

const SHARE_IMAGE = "https://imunoscan.netlify.app/share-imunoscan.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://imunoscan.netlify.app/" },
      { property: "og:image", content: SHARE_IMAGE },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "canonical", href: "https://imunoscan.netlify.app/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 90% at 78% 8%, oklch(0.6041 0.2028 23.11 / 0.08), transparent 68%), radial-gradient(50% 80% at 8% 90%, oklch(0.6386 0.1249 241.04 / 0.06), transparent 70%)",
        }}
      />

      <div className="shell relative grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <Reveal
            as="h1"
            className="text-[length:var(--text-display)] font-semibold leading-[0.97] tracking-[-0.03em] text-ink-950"
          >
            Precisão no diagnóstico <span className="text-blue-700">imuno-hematológico</span>
          </Reveal>
          <Reveal as="p" delay={80} className="measure mt-6 text-lg leading-relaxed text-ink-800">
            {DESCRIPTION}
          </Reveal>
          <Reveal delay={140} className="mt-9">
            <ButtonLink to="/produtos" size="lg">
              Explorar produtos
              <ArrowRight />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="relative h-[300px] sm:h-[380px] lg:h-[520px]">
          <RbcField />
        </div>
      </div>
    </section>
  );
}
