import type { Faq } from "@/lib/faq";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-y border-rose/60">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-rose/60 last:border-b-0">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-medium text-ink">
            {item.question}
            <span
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rose text-lg leading-none text-wine transition group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <div className="max-w-3xl space-y-3 pb-5">
            {item.answer.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-sm leading-relaxed text-[#5E5854] md:text-base">
                {paragraph}
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
