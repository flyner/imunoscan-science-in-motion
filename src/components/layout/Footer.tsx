import { Link } from "@tanstack/react-router";
import { Erythrocyte } from "@/components/brand/Erythrocyte";
import { LogoMark } from "@/components/brand/LogoMark";
import { project } from "@/lib/content";
import { productLines } from "@/data/product-lines";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-white/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-16 hidden md:block"
        style={{ filter: "blur(1px)" }}
      >
        <Erythrocyte size={340} tilt={-16} variant={2} opacity={0.14} />
      </div>

      <div className="shell relative section-y-sm">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-flex items-center rounded-lg bg-white px-3.5 py-2.5">
              <LogoMark height={30} entry={false} interactive={false} />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">{project.legal_entity}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/75">
              Atendimento ao cliente:{" "}
              <a href="tel:+553134881871" className="font-semibold text-white hover:underline">
                (31) 3488-1871
              </a>
            </p>
          </div>

          <FooterColumn title="Linhas de produtos">
            {productLines.map((line) => (
              <FooterLink key={line.slug} to={`/produtos/${line.slug}`}>
                {line.name}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Institucional">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/a-imunoscan">Quem somos</FooterLink>
            <FooterLink to="/documentacao">Informações técnicas</FooterLink>
            <FooterLink to="/produtos">Produtos</FooterLink>
            <FooterLink to="/links">Links</FooterLink>
          </FooterColumn>

          <FooterColumn title="Atendimento">
            <FooterLink to="/contato">Contato</FooterLink>
            <FooterLink to="/cotacao">Solicitar cotação</FooterLink>
          </FooterColumn>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/45">
          <p>
            © {year} {project.legal_entity}. Conteúdo técnico destinado a profissionais de saúde e pesquisa.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/50">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to as never}
        className="text-sm text-white/75 transition-colors duration-[var(--duration-fast)] hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}
