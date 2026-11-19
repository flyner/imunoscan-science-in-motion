import { createFileRoute, redirect } from "@tanstack/react-router";
import { getLine, lineForLegacySlug } from "@/lib/content";
import { LinePage, PageNotFound } from "@/components/page/CategoryPage";

export const Route = createFileRoute("/produtos/$slug")({
  beforeLoad: ({ params }) => {
    const legacy = lineForLegacySlug(params.slug);
    if (legacy) {
      throw redirect({ to: "/produtos/$slug", params: { slug: legacy.slug }, statusCode: 301 });
    }
  },
  head: ({ params }) => {
    const line = getLine(params.slug);
    if (!line) {
      return { meta: [{ title: "Página não encontrada — ImunoScan" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${line.title} — ImunoScan`;
    return {
      meta: [
        { title },
        { name: "description", content: line.description },
        { property: "og:title", content: title },
        { property: "og:description", content: line.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `https://imunoscan.netlify.app/produtos/${line.slug}` }],
    };
  },
  component: LineRoute,
});

function LineRoute() {
  const { slug } = Route.useParams();
  const line = getLine(slug);
  if (!line) return <PageNotFound label="Linha de produtos" />;
  return <LinePage line={line} />;
}
