import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { articles, readingMinutes } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Artigos e informações",
  description:
    "Textos informativos sobre INSS, CNIS, BPC/LOAS, benefícios por incapacidade e planejamento previdenciário.",
};

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ArtigosPage() {
  return (
    <>
      <PageHero
        eyebrow="Informação"
        title="Artigos e informações"
        lede="Textos para tornar o tema mais claro. Eles não substituem a análise do seu caso e não prometem resultado."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Artigos e informações" },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container>
          <div className="divide-y divide-rose/50 border-y border-rose/50">
            {articles.map((article) => (
              <article key={article.slug} className="grid gap-3 py-8 md:grid-cols-[220px_1fr] md:gap-12">
                <p className="text-sm text-[#5E5854]">
                  {formatDate(article.date)}
                  <span className="mx-2 text-rose">·</span>
                  {readingMinutes(article)} min de leitura
                </p>
                <div>
                  <h2 className="font-serif text-3xl font-medium leading-tight text-wine md:text-4xl">
                    <Link href={`/artigos/${article.slug}`} className="hover:text-wine-mid">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-2xl leading-relaxed text-[#5E5854]">{article.excerpt}</p>
                  <Link href={`/artigos/${article.slug}`} className="mt-4 inline-flex text-sm font-medium text-wine-mid hover:text-wine">
                    Ler artigo →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
