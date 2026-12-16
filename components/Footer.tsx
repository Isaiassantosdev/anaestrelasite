import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/Container";
import { Star } from "@/components/Star";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-wine text-ivory">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_0.8fr_0.9fr] md:py-20">
        <div>
          <p className="flex items-center gap-3 font-serif text-3xl">
            <Star className="h-5 w-5 text-ivory" />
            {site.name}
          </p>
          <p className="mt-2 text-sm font-medium uppercase tracking-[0.08em] text-ivory">{site.practice}</p>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-ivory">
            Orientação e acompanhamento em direito previdenciário, com atendimento humanizado, presencial e on-line.
          </p>
          <p className="mt-4 text-base text-ivory">{site.oab}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-ivory">Navegação</p>
          <ul className="mt-4 space-y-2 text-base">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-ivory">Contato</p>
          <ul className="mt-4 space-y-2 text-base">
            <li>
              <a className="underline decoration-white/40 underline-offset-4 hover:decoration-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="underline decoration-white/40 underline-offset-4 hover:decoration-white" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                {site.instagram}
              </a>
            </li>
            <li>{site.city}</li>
            <li>
              <Link href="/agendamento" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                Agendar atendimento
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                Política de privacidade
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6">
          <p className="max-w-4xl text-sm leading-relaxed text-ivory">{site.ethics}</p>
          <p className="mt-4 text-sm text-ivory">
            © {year} {site.name}. {site.oab}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
