import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { EmailForm } from "@/components/EmailForm";
import { PageHero } from "@/components/PageHero";
import { areas } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Agendamento",
  description:
    "Peça um horário de atendimento presencial ou on-line com Ana Estrela, advogada previdenciarista em São Paulo.",
};

export default function AgendamentoPage() {
  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Agendar atendimento"
        lede="O formulário registra um pedido de horário. A confirmação chega por e-mail ou mensagem, conforme a disponibilidade."
        crumb={[
          { href: "/", label: "Início" },
          { href: "/contato", label: "Contato" },
          { label: "Agendamento" },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container size="narrow">
          <EmailForm
            subject="Pedido de agendamento pelo site — Ana Estrela"
            intro="Atendimento presencial em São Paulo e on-line. Informe uma preferência de período. O horário fica confirmado somente depois do retorno."
            submitLabel="Enviar pedido de agendamento"
            fields={[
              { name: "nome", label: "Nome", type: "text", required: true, autoComplete: "name" },
              { name: "email", label: "E-mail", type: "email", required: true, autoComplete: "email" },
              { name: "telefone", label: "Telefone", type: "tel", required: true, autoComplete: "tel" },
              {
                name: "modalidade",
                label: "Modalidade",
                type: "select",
                required: true,
                options: [
                  { value: "online", label: "On-line" },
                  { value: "presencial", label: "Presencial em São Paulo" },
                ],
              },
              {
                name: "tema",
                label: "Tema",
                type: "select",
                required: true,
                options: [
                  { value: "geral", label: "Ainda não sei dizer" },
                  ...areas.map((area) => ({ value: area.slug, label: area.cardTitle })),
                ],
              },
              {
                name: "periodo",
                label: "Período de preferência",
                type: "select",
                required: true,
                options: [
                  { value: "manha", label: "Manhã" },
                  { value: "tarde", label: "Tarde" },
                  { value: "flexivel", label: "Tenho flexibilidade" },
                ],
              },
              { name: "data", label: "Data de preferência", type: "date" },
              {
                name: "observacao",
                label: "Observação",
                type: "textarea",
                maxLength: 800,
              },
            ]}
          />
        </Container>
      </section>
    </>
  );
}
