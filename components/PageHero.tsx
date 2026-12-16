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
          <nav aria-label="Trilha" className="mb-6 text-sm text-[#5E5854]">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumb.map((item, index) => (
                <li key={item.label} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {item.href ? (
                    <Link href={item.href} className="hover:text-wine">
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
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-wine-mid">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.1] text-wine md:text-6xl">
          {title}
        </h1>
        {lede ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#5E5854]">{lede}</p> : null}
      </Container>
    </header>
  );
}
