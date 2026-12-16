import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { FaqList } from "@/components/FaqList";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Perguntas frequentes",
  description:
    "Dúvidas sobre atendimento previdenciário, CNIS, BPC, benefícios por incapacidade e agendamento com Ana Estrela.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Dúvidas"
        title="Perguntas frequentes"
        lede="Respostas gerais sobre o atendimento e sobre temas que costumam aparecer na primeira conversa."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Perguntas frequentes" },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container size="narrow">
          <FaqList items={faqs} />
          <div className="mt-12 rounded-[1.5rem] bg-white p-8 shadow-card">
            <h2 className="font-serif text-3xl font-medium text-wine">Sua pergunta ficou de fora?</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5E5854]">
              Escreva pelo formulário. A mensagem abre uma conversa. Ela não substitui a análise dos documentos.
            </p>
            <Link href="/contato" className="mt-6 inline-flex rounded-full bg-wine px-6 py-3 text-sm font-medium text-ivory hover:bg-wine-mid">
              Entre em contato
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
