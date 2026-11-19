import { createFileRoute, redirect } from "@tanstack/react-router";

/** Antigo hub de diagnóstico: o catálogo agora vive em /produtos. */
export const Route = createFileRoute("/diagnostico-imuno-hematologia")({
  beforeLoad: () => {
    throw redirect({ to: "/produtos", statusCode: 301 });
  },
});
