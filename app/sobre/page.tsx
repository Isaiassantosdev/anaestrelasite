import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { QuotePanel } from "@/components/QuotePanel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sobre mim",
  description:
    "Ana Estrela, advogada previdenciarista, OAB/SP 552.726. Atendimento humanizado e acompanhamento individualizado de segurados e beneficiários.",
};

const principios = [
  {
    title: "Clareza",
    text: "O direito previdenciário fica mais acessível quando a explicação cabe na vida de quem pergunta.",
  },
  {
    title: "Escuta",
    text: "Cada benefício carrega uma história de trabalho, de saúde ou de família. A análise começa por ela.",
  },
  {
    title: "Técnica",
    text: "A orientação se apoia nos documentos, no extrato e nos requisitos legais do caso concreto.",
  },
  {
    title: "Acompanhamento",
    text: "O caminho pode ser administrativo, judicial ou os dois, conforme o que o caso pedir.",
  },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre mim"
        title="Ana Estrela"
        lede="Advogada com atuação em Direito Previdenciário, dedicada à orientação e defesa dos direitos dos segurados e beneficiários da Previdência Social."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Sobre mim" },
        ]}
      />
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <QuotePanel />
          <div className="max-w-xl lg:pt-4">
            <p className="text-sm text-[#5E5854]">
              {site.role} <span className="text-rose">|</span> {site.oab}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-ink">
              Minha missão é tornar o acesso aos direitos previdenciários mais claro e acessível, oferecendo
              atendimento humanizado, análise técnica e acompanhamento individualizado de cada caso.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#4e4946]">
              Acredito que, por trás de cada benefício previdenciário, existe uma história de vida que merece ser
              respeitada.
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#4e4946]">
              O atendimento acontece em São Paulo e on-line, mediante agendamento. A primeira conversa serve para
              compreender a situação e os documentos. A partir daí, a orientação indica o caminho adequado, sem
              promessa de resultado.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contato" className="inline-flex rounded-full bg-wine px-6 py-3 text-sm font-medium text-ivory hover:bg-wine-mid">
                Entre em contato
              </Link>
              <Link href="/areas" className="inline-flex rounded-full border border-wine px-6 py-3 text-sm font-medium text-wine hover:bg-wine hover:text-ivory">
                Áreas de atuação
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <section className="border-t border-rose/30 bg-white py-16 md:py-24">
        <Container>
          <h2 className="font-serif text-4xl font-medium text-wine">O que orienta o trabalho</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {principios.map((item) => (
              <article key={item.title} className="rounded-[1.35rem] border border-rose/40 bg-ivory p-7">
                <h3 className="font-serif text-3xl text-wine">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5854] md:text-base">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
