import Link from "next/link";
import { AreaCard } from "@/components/AreaCard";
import { Container } from "@/components/Container";
import { FaqList } from "@/components/FaqList";
import { Portrait } from "@/components/Portrait";
import { QuotePanel } from "@/components/QuotePanel";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredAreas } from "@/lib/areas";
import { articles } from "@/lib/articles";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

const diferenciais = [
  { n: "01", title: "Atendimento humanizado e individualizado" },
  { n: "02", title: "Análise detalhada de cada caso" },
  { n: "03", title: "Comunicação clara e acessível" },
  { n: "04", title: "Ética e transparência" },
  { n: "05", title: "Acompanhamento administrativo e judicial" },
  { n: "06", title: "Atendimento presencial e on-line" },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-rose/30">
        <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div className="rise">
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-wine">
              {site.practice}
              <span className="mx-2 text-muted">·</span>
              <span className="whitespace-nowrap">{site.oab}</span>
            </p>
            <h1 className="mt-5 font-serif text-[2.5rem] font-semibold leading-[1.2] text-ink sm:text-5xl lg:text-6xl">
              Seus direitos merecem atenção.
              <span className="mt-3 block font-semibold text-wine">Sua história merece respeito.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Advocacia previdenciária dedicada à proteção dos seus direitos perante o INSS, com atendimento
              humanizado, orientação jurídica individualizada e acompanhamento administrativo e judicial.
            </p>
            <p className="mt-4 text-sm text-muted">
              Atendimento presencial e on-line, mediante{" "}
              <Link href="/agendamento" className="link">
                agendamento
              </Link>
              .
            </p>
            <Link
              href="/contato"
              className="mt-8 inline-flex rounded-full bg-wine px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-wine-mid"
            >
              Entre em contato
            </Link>
          </div>
          <div className="rise rise-delay">
            <Portrait />
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="areas-titulo">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="areas-titulo" className="font-serif text-4xl font-semibold text-wine md:text-[2.75rem]">
              Áreas de atuação
            </h2>
            <p className="mt-4 text-base text-muted md:text-lg">
              Orientação jurídica em todas as etapas da sua vida previdenciária.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {featuredAreas().map((area) => (
              <AreaCard key={area.slug} area={area} />
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link href="/areas" className="text-base font-semibold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
              Ver todas as áreas →
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-y border-rose/30 bg-white py-20 md:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <QuotePanel compact />
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-wine">Sobre mim</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-wine md:text-5xl">{site.name}</h2>
            <p className="mt-2 text-sm text-muted">
              {site.role} <span className="text-muted">|</span> {site.oab}
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink">
              Advogada com atuação em Direito Previdenciário, dedicada à orientação e defesa dos direitos dos
              segurados e beneficiários da Previdência Social.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink">
              Minha missão é tornar o acesso aos direitos previdenciários mais claro e acessível, oferecendo
              atendimento humanizado, análise técnica e acompanhamento individualizado de cada caso.
            </p>
            <Link href="/sobre" className="mt-8 inline-flex text-base font-semibold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
              Ler a apresentação →
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28" aria-labelledby="diferenciais-titulo">
        <Container>
          <SectionHeading
            title="Como é o atendimento"
            subtitle="Um percurso claro, do primeiro contato ao acompanhamento do que for adequado ao caso."
          />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {diferenciais.map((item) => (
              <li key={item.n} className="rounded-[1.35rem] bg-white px-7 py-8 shadow-card">
                <span className="font-serif text-3xl font-semibold text-wine">{item.n}</span>
                <h3 className="mt-4 text-lg font-medium leading-snug text-ink">{item.title}</h3>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-rose/30 bg-white py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading align="left" title="Artigos e informações" subtitle="Textos para orientar a leitura do tema, antes da análise do caso." />
            <Link href="/artigos" className="text-sm font-medium text-wine hover:text-wine">
              Ver todos →
            </Link>
          </div>
          <div className="mt-12 divide-y divide-rose/50 border-y border-rose/50">
            {articles.slice(0, 3).map((article) => (
              <article key={article.slug} className="grid gap-3 py-7 md:grid-cols-[180px_1fr] md:gap-10">
                <p className="text-sm text-muted">
                  {new Date(`${article.date}T12:00:00`).toLocaleDateString("pt-BR", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <div>
                  <h3 className="font-serif text-3xl font-semibold leading-tight text-wine">
                    <Link href={`/artigos/${article.slug}`} className="hover:text-wine">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading title="Perguntas frequentes" subtitle="Respostas diretas sobre o atendimento e alguns temas do dia a dia previdenciário." />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqList items={faqs.slice(0, 4)} />
            <p className="mt-8 text-center">
              <Link href="/faq" className="text-sm font-medium text-wine hover:text-wine">
                Ver todas as perguntas →
              </Link>
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-rose/30 bg-white py-16">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-wine">Instagram</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-wine">Informações no perfil profissional</h2>
            <p className="mt-3 text-muted">{site.instagram}</p>
          </div>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-wine px-6 py-3 text-sm font-medium text-wine transition hover:bg-wine hover:text-ivory"
          >
            Abrir Instagram
          </a>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="rounded-[2rem] bg-wine px-6 py-14 text-center text-ivory md:px-16 md:py-16">
            <h2 className="font-serif text-4xl font-semibold md:text-5xl">Vamos conversar sobre o seu caso.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/80 md:text-base">
              Atendimento presencial e on-line, mediante agendamento. A conversa começa pela escuta e pela análise dos documentos.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contato" className="inline-flex rounded-full bg-ivory px-6 py-3 text-sm font-medium text-wine hover:bg-rose">
                Entre em contato
              </Link>
              <Link
                href="/agendamento"
                className="inline-flex rounded-full border border-ivory/40 px-6 py-3 text-sm font-medium text-ivory hover:border-ivory"
              >
                Agendar atendimento
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
