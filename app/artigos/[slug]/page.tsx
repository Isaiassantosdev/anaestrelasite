import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { articles, getArticle, readingMinutes } from "@/lib/articles";
import { getArea } from "@/lib/areas";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Artigo" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const area = getArea(article.areaSlug);
  const current = articles.findIndex((item) => item.slug === article.slug);
  const next = articles[(current + 1) % articles.length];
  const date = new Date(`${article.date}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="py-14 md:py-20">
      <Container size="narrow">
        <nav aria-label="Trilha" className="text-sm text-[#5E5854]">
          <Link href="/" className="hover:text-wine">
            Início
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <Link href="/artigos" className="hover:text-wine">
            Artigos e informações
          </Link>
        </nav>
        <p className="mt-8 text-sm text-[#5E5854]">
          {date}
          <span className="mx-2 text-rose">·</span>
          {readingMinutes(article)} min de leitura
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.12] text-wine md:text-5xl">{article.title}</h1>
        <p className="mt-6 border-l-2 border-rose pl-4 text-sm leading-relaxed text-[#5E5854]">
          Texto informativo. Ele não substitui a análise do seu caso e não promete resultado.
        </p>
        <div className="mt-10">
          {article.blocks.map((block, index) => {
            if (block.type === "h2") {
              return (
                <h2 key={index} className="mt-10 font-serif text-3xl font-medium text-wine">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "ul") {
              return (
                <ul key={index} className="mt-4 space-y-2 pl-5 text-base leading-relaxed text-[#3f3a38]">
                  {block.items.map((item) => (
                    <li key={item} className="list-disc">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="mt-4 text-base leading-relaxed text-[#3f3a38] md:text-[1.05rem]">
                {block.text}
              </p>
            );
          })}
        </div>
        {area ? (
          <p className="mt-10 text-sm leading-relaxed text-[#5E5854]">
            Tema relacionado:{" "}
            <Link href={`/areas/${area.slug}`} className="link">
              {area.cardTitle}
            </Link>
            .
          </p>
        ) : null}
        <p className="mt-6 text-xs leading-relaxed text-[#5E5854]">{site.ethics}</p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-rose/50 pt-8">
          <Link href="/artigos" className="text-sm font-medium text-wine-mid hover:text-wine">
            ← Todos os artigos
          </Link>
          <Link href={`/artigos/${next.slug}`} className="text-sm font-medium text-wine hover:text-wine-mid">
            Próximo: {next.title}
          </Link>
        </div>
      </Container>
    </article>
  );
}
