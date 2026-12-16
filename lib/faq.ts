export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "O atendimento pode ser on-line?",
    answer:
      "Sim. O atendimento é presencial, em São Paulo, e on-line, sempre mediante agendamento. A forma é combinada conforme a conversa e os documentos.",
  },
  {
    question: "Entrar em contato significa que o benefício será concedido?",
    answer:
      "O contato inicia uma orientação. A concessão, o restabelecimento ou a revisão dependem dos requisitos legais e das provas do caso concreto. Este site não promete resultado.",
  },
  {
    question: "Quais documentos ajudam na primeira análise?",
    answer:
      "Em geral, documento de identidade, CPF, comprovante de residência e o extrato do CNIS. Conforme o tema, podem ser úteis a carta do INSS, laudos, carteiras de trabalho e comprovantes de contribuição. Se algo faltar, a orientação indica o próximo documento.",
  },
  {
    question: "O que é o CNIS?",
    answer:
      "É o Cadastro Nacional de Informações Sociais, extrato em que constam vínculos, remunerações e contribuições. Inconsistências nesse cadastro podem interferir no reconhecimento de um direito.",
  },
  {
    question: "Um benefício negado encerra o assunto?",
    answer:
      "A decisão do INSS informa os motivos do indeferimento. A partir dela, pode haver recurso ou outra medida, observados os prazos e o caso concreto.",
  },
  {
    question: "BPC é o mesmo que aposentadoria?",
    answer:
      "O Benefício de Prestação Continuada é assistencial, previsto na LOAS, e independe de contribuição prévia. Destina-se a idosos e a pessoas com deficiência que preencham os requisitos legais, inclusive os socioeconômicos.",
  },
  {
    question: "Qual a diferença geral entre auxílio-doença e auxílio-acidente?",
    answer:
      "O auxílio por incapacidade temporária, ainda chamado de auxílio-doença, se relaciona à incapacidade para o trabalho por um período. O auxílio-acidente tem natureza indenizatória e considera sequela permanente que reduza a capacidade para o trabalho habitual. A definição depende da avaliação do caso.",
  },
  {
    question: "Como peço um horário?",
    answer:
      "Pela página de agendamento ou pelo formulário de contato. O pedido fica sujeito a confirmação, por e-mail ou mensagem, conforme a disponibilidade.",
  },
  {
    question: "O acompanhamento é só na via administrativa?",
    answer:
      "A atuação pode incluir requerimentos e recursos administrativos e, quando essa for a medida adequada, a via judicial.",
  },
  {
    question: "Posso enviar exames e laudos pelo site?",
    answer:
      "A primeira mensagem pode ser breve. Documentos de saúde e outros dados sensíveis ficam mais reservados quando apresentados no atendimento já agendado.",
  },
  {
    question: "O que leio no site vale para o meu caso?",
    answer:
      "Os textos são informativos e gerais. Eles apresentam temas do direito previdenciário e não substituem a análise dos seus documentos.",
  },
];
