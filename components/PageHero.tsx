import Link from "next/link";
import { Container } from "@/components/Container";

export function PageHero({
  eyebrow,
  title,
  lede,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  crumb?: { href?: string; label: string }[];
}) {
  return (
    <header className="border-b border-rose/40">
      <Container className="py-14 md:py-20">
        {crumb ? (
          <nav aria-label="Trilha" className="mb-6 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumb.map((item, index) => (
                <li key={item.label} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {item.href ? (
                    <Link href={item.href} className="underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-ink">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-wine">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-snug text-wine md:text-6xl">
          {title}
        </h1>
        {lede ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p> : null}
      </Container>
    </header>
  );
}
