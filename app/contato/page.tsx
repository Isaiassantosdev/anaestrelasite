import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { EmailForm } from "@/components/EmailForm";
import { PageHero } from "@/components/PageHero";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com Ana Estrela, advogada previdenciarista. Atendimento presencial em São Paulo e on-line, mediante agendamento.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Entre em contato"
        lede="Conte, em linhas gerais, o que você precisa. O retorno combina o atendimento, presencial ou on-line."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Contato" },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.5rem] bg-white p-8 shadow-card">
            <h2 className="font-serif text-3xl font-medium text-wine">{site.fullName}</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-wine-mid">OAB</dt>
                <dd className="mt-1">{site.oab}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-wine-mid">E-mail</dt>
                <dd className="mt-1">
                  <a className="link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-wine-mid">Instagram</dt>
                <dd className="mt-1">
                  <a className="link" href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {site.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-wine-mid">Cidade</dt>
                <dd className="mt-1">{site.city}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-[#5E5854]">
              Prefere escolher um horário?{" "}
              <Link href="/agendamento" className="link">
                Peça um agendamento
              </Link>
              .
            </p>
          </div>
          <EmailForm
            subject="Contato pelo site — Ana Estrela"
            intro="Use uma mensagem curta. Documentos e dados de saúde podem ser apresentados no atendimento."
            submitLabel="Enviar mensagem"
            fields={[
              { name: "nome", label: "Nome", type: "text", required: true, autoComplete: "name" },
              { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
              { name: "telefone", label: "Telefone", type: "tel", required: true, autoComplete: "tel" },
              {
                name: "assunto",
                label: "Tema",
                type: "select",
                required: true,
                options: [
                  { value: "geral", label: "Ainda não sei dizer" },
                  ...areas.map((area) => ({ value: area.slug, label: area.cardTitle })),
                ],
              },
              { name: "mensagem", label: "Mensagem", type: "textarea", required: true, maxLength: 1200 },
            ]}
          />
        </Container>
      </section>
    </>
  );
}
