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
            <Star className="h-5 w-5 text-rose" />
            {site.name}
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.18em] text-rose">{site.practice}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/80">
            Orientação e acompanhamento em direito previdenciário, com atendimento humanizado, presencial e on-line.
          </p>
          <p className="mt-4 text-sm text-ivory/80">{site.oab}</p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-rose">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/90 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-rose">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/90">
            <li>
              <a className="hover:text-white" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-white" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                {site.instagram}
              </a>
            </li>
            <li>{site.city}</li>
            <li>
              <Link href="/agendamento" className="hover:text-white">
                Agendar atendimento
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-white">
                Política de privacidade
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-6">
          <p className="max-w-4xl text-xs leading-relaxed text-ivory/70">{site.ethics}</p>
          <p className="mt-4 text-xs text-ivory/70">
            © {year} {site.name}. {site.oab}.
          </p>
        </Container>
      </div>
    </footer>
  );
}
