import { site } from "@/lib/site";
import { Star } from "@/components/Star";

export function QuotePanel({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] bg-wine p-8 text-ivory md:p-10 ${
        compact ? "" : "lg:aspect-[4/5] lg:min-h-0 lg:p-12"
      }`}
    >
      <Star className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 text-white/10" />
      <p className="relative flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-rose">
        <Star className="h-4 w-4" />
        {site.city}
      </p>
      <blockquote className="relative mt-10 font-serif text-3xl font-medium italic leading-snug md:text-4xl">
        Por trás de cada benefício previdenciário, existe uma história de vida que merece ser respeitada.
      </blockquote>
      <div className="relative mt-10">
        <p className="font-serif text-2xl">{site.name}</p>
        <p className="mt-1 text-sm text-rose">
          {site.role} · {site.oab}
        </p>
      </div>
    </aside>
  );
}
