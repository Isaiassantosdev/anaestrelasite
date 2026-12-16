/**
 * Ajustes do site, num lugar só:
 * - whatsapp: apenas números, com DDI e DDD. Exemplo: "5511987654321".
 *   Vazio leva o botão flutuante à página de contato.
 * - url: domínio definitivo na publicação. Exemplo: "https://www.seudominio.com.br"
 * - portrait: arquivo em public. Exemplo: "/ana.jpg". Vazio mantém o painel tipográfico.
 */
export const site = {
  name: "Ana Estrela",
  practice: "Advocacia Previdenciária",
  fullName: "Ana Estrela – Advocacia Previdenciária",
  role: "Advogada",
  oab: "OAB/SP 552.726",
  email: "adv.anaestrela@gmail.com",
  instagram: "@adv.anaestrela",
  instagramUrl: "https://www.instagram.com/adv.anaestrela/",
  city: "São Paulo – SP",
  whatsapp: "",
  whatsappMessage:
    "Olá, gostaria de conversar sobre um atendimento em direito previdenciário.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  portrait: "/ana.png",
  description:
    "Advocacia previdenciária em São Paulo. Ana Estrela, OAB/SP 552.726, orienta segurados e beneficiários do INSS com atendimento humanizado, presencial e on-line.",
  ethics:
    "O conteúdo deste site tem caráter exclusivamente informativo. Não constitui consulta jurídica nem promessa de resultado. A análise depende dos requisitos legais e dos documentos de cada caso. Publicidade realizada em conformidade com o Código de Ética e Disciplina da OAB.",
};

export const nav = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre mim" },
  { href: "/areas", label: "Áreas de atuação" },
  { href: "/artigos", label: "Artigos e informações" },
  { href: "/faq", label: "Perguntas frequentes" },
  { href: "/contato", label: "Contato" },
] as const;

export function whatsappHref() {
  if (!site.whatsapp) return "/contato";
  const text = encodeURIComponent(site.whatsappMessage);
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}
