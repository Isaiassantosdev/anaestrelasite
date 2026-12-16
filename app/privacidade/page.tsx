import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a advogada Ana Estrela trata os dados enviados pelo site, em conformidade com a LGPD.",
};

const sections = [
  {
    title: "Quem é a responsável",
    paragraphs: [
      `${site.name}, ${site.role.toLowerCase()}, ${site.oab}, com atuação em ${site.city}, é a controladora dos dados enviados por este site. O contato para assuntos de privacidade é ${site.email}.`,
      "Não há endereço de escritório publicado nesta página. O local do atendimento presencial é informado no momento do agendamento.",
    ],
  },
  {
    title: "Quais dados podem ser informados",
    paragraphs: [
      "Pelo formulário de contato ou de agendamento, você pode informar nome, e-mail, telefone, tema do atendimento, preferência de horário e uma mensagem livre.",
      "Se a mensagem trouxer dado sobre saúde, deficiência, vida familiar ou outra informação sensível, ela será tratada somente para compreender o pedido de atendimento, com o cuidado que a Lei Geral de Proteção de Dados exige para essa categoria.",
    ],
  },
  {
    title: "Para que os dados são usados",
    paragraphs: [
      "Os dados servem para responder ao contato, combinar atendimento presencial ou on-line e, se a conversa seguir, orientar o caso. Eles não são usados para mala direta nem vendidos.",
      "A base desse tratamento é o seu consentimento, registrado na caixa de autorização do formulário, e a realização de procedimentos preliminares relacionados a um possível atendimento jurídico.",
    ],
  },
  {
    title: "O site não guarda o formulário",
    paragraphs: [
      "Os formulários não são armazenados em banco de dados deste site. Ao enviar, o seu próprio aplicativo de e-mail abre com a mensagem pronta, dirigida a " +
        site.email +
        ". A partir daí, a mensagem segue pelas regras do serviço de e-mail que você utiliza e da caixa que recebe o contato.",
      "Este site não usa cookies de rastreamento nem ferramentas de publicidade. O provedor que hospedar a página pode manter registros técnicos de acesso, pelo tempo necessário à segurança do serviço.",
    ],
  },
  {
    title: "WhatsApp e Instagram",
    paragraphs: [
      `O botão de WhatsApp, quando o número estiver publicado, e o link do Instagram (${site.instagram}) abrem serviços de terceiros. A partir do clique, o tratamento passa a seguir também as políticas dessas plataformas.`,
    ],
  },
  {
    title: "Por quanto tempo",
    paragraphs: [
      "As mensagens recebidas por e-mail permanecem pelo tempo necessário para responder, acompanhar o atendimento e cumprir deveres legais da advocacia, inclusive guarda de documentos quando houver relação profissional.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "Você pode pedir confirmação do tratamento, acesso, correção, eliminação dos dados desnecessários, informação sobre compartilhamento e revogação do consentimento. O pedido é feito pelo e-mail " +
        site.email +
        ". A revogação não apaga tratamentos já realizados de forma lícita e não afasta dever de guarda quando ele existir.",
      "Também é possível apresentar reclamação à Autoridade Nacional de Proteção de Dados.",
    ],
  },
  {
    title: "Crianças e adolescentes",
    paragraphs: [
      "O site não é dirigido a crianças. Quando o atendimento envolver benefício de criança ou adolescente, o contato deve ser feito pelo responsável legal, com os dados estritamente necessários.",
    ],
  },
  {
    title: "Atualização",
    paragraphs: [
      "Esta política pode ser atualizada para refletir o funcionamento do site. A versão vigente é a publicada nesta página. Data desta versão: 15 de dezembro de 2026.",
    ],
  },
];

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        eyebrow="LGPD"
        title="Política de privacidade"
        lede="Como os dados enviados por este site são tratados."
        crumb={[
          { href: "/", label: "Início" },
          { label: "Política de privacidade" },
        ]}
      />
      <section className="py-14 md:py-20">
        <Container size="narrow" className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-serif text-3xl font-medium text-wine">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 text-base leading-relaxed text-[#3f3a38]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </Container>
      </section>
    </>
  );
}
