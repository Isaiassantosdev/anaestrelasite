import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaCard } from "@/components/AreaCard";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { areas, getArea, relatedAreas } from "@/lib/areas";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return { title: "Área de atuação" };
  return {
    title: area.cardTitle,
    description: area.intro,
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();
  const related = relatedAreas(area.slug);

  return (
    <>
      <PageHero
        eyebrow="Área de atuação"
        title={area.title}
        lede={area.intro}
        crumb={[
          { href: "/", label: "Início" },
          { href: "/areas", label: "Áreas de atuação" },
          { label: area.cardTitle },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <p className="max-w-2xl text-base leading-relaxed text-ink md:text-lg">{area.detail}</p>
            <div className="mt-8 rounded-[1.5rem] bg-white p-7 shadow-card md:p-9">
              <h2 className="font-serif text-3xl font-semibold text-wine">Como a orientação pode ajudar</h2>
              <ul className="mt-6 space-y-3">
                {area.topics.map((topic) => (
                  <li key={topic} className="flex gap-3 text-base leading-relaxed text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine-mid" aria-hidden="true" />
                    <span>{topic.replace(/\.$/, "")}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">{site.ethics}</p>
          </div>
          <aside className="h-fit rounded-[1.5rem] bg-wine p-8 text-ivory lg:sticky lg:top-24">
            <h2 className="font-serif text-3xl font-semibold leading-tight">Fale sobre este tema</h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80">
              Atendimento presencial e on-line, mediante agendamento. A conversa é individual e não antecipa resultado.
            </p>
            <Link
              href="/contato"
              className="mt-6 inline-flex rounded-full bg-ivory px-5 py-3 text-sm font-medium text-wine hover:bg-rose"
            >
              Entre em contato
            </Link>
            <Link href="/agendamento" className="mt-4 block text-base text-ivory underline decoration-white/50 underline-offset-4 hover:decoration-white">
              Agendar atendimento
            </Link>
          </aside>
        </Container>
      </section>
      <section className="border-t border-rose/30 py-14 md:py-20">
        <Container>
          <h2 className="font-serif text-3xl font-semibold text-wine md:text-4xl">Outras áreas</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <AreaCard key={item.slug} area={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
