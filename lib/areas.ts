export type IconName =
  | "accessibility"
  | "baby"
  | "hand-heart"
  | "heart-pulse"
  | "landmark"
  | "users"
  | "clipboard"
  | "scale"
  | "file-pen"
  | "file-check"
  | "user";

export type Area = {
  slug: string;
  title: string;
  cardTitle: string;
  summary: string;
  intro: string;
  detail: string;
  topics: string[];
  icon: IconName;
};

export const areas: Area[] = [
  {
    slug: "auxilio-acidente",
    title: "Auxílio-acidente",
    cardTitle: "Auxílio-acidente",
    summary: "Sequelas permanentes que reduzem a capacidade laboral.",
    intro:
      "Benefício de natureza indenizatória destinado aos segurados legalmente elegíveis que, após sofrerem acidente de qualquer natureza, apresentem sequelas permanentes que reduzam sua capacidade para o trabalho habitual.",
    detail:
      "A orientação parte dos documentos médicos e da história de trabalho. O objetivo é compreender se a sequela se enquadra nos requisitos legais, inclusive quando já houve benefício por incapacidade.",
    topics: [
      "Análise de sequelas decorrentes de acidentes.",
      "Acidentes de trabalho e de trânsito.",
      "Análise de benefícios anteriores por incapacidade.",
      "Requerimentos administrativos e ações judiciais.",
    ],
    icon: "accessibility",
  },
  {
    slug: "salario-maternidade",
    title: "Salário-maternidade",
    cardTitle: "Salário-maternidade",
    summary: "Proteção previdenciária durante a maternidade.",
    intro:
      "Orientação jurídica para mulheres que buscam o reconhecimento do direito ao salário-maternidade.",
    detail:
      "Os requisitos mudam conforme a categoria: emprego, contribuição como autônoma, MEI, facultativa, desemprego ou adoção. A análise considera a situação concreta e a documentação, inclusive a discussão sobre carência, quando ela se aplica.",
    topics: [
      "Gestantes.",
      "Mães desempregadas.",
      "Trabalhadoras autônomas.",
      "Microempreendedoras individuais (MEI).",
      "Seguradas facultativas.",
      "Mães adotantes.",
      "Análise do direito ao benefício com uma única contribuição, conforme os requisitos legais aplicáveis.",
    ],
    icon: "baby",
  },
  {
    slug: "bpc-loas",
    title: "BPC/LOAS – Benefício assistencial",
    cardTitle: "BPC / LOAS",
    summary: "Amparo assistencial para idosos e pessoas com deficiência.",
    intro:
      "Orientação para pessoas idosas e pessoas com deficiência em situação de vulnerabilidade socioeconômica.",
    detail:
      "O Benefício de Prestação Continuada é assistencial. Ele não se confunde com aposentadoria e não depende de contribuição ao INSS. A conversa verifica idade ou deficiência, os critérios socioeconômicos e o que fazer quando o benefício foi negado, suspenso ou cessado.",
    topics: [
      "BPC para idosos com 65 anos ou mais.",
      "BPC para pessoas com deficiência.",
      "BPC para crianças e adultos com autismo.",
      "Análise dos critérios socioeconômicos.",
      "Benefícios indeferidos, suspensos ou cessados.",
    ],
    icon: "hand-heart",
  },
  {
    slug: "auxilio-doenca",
    title: "Auxílio-doença e aposentadoria por invalidez",
    cardTitle: "Auxílio-doença",
    summary: "Benefícios por incapacidade temporária ou permanente.",
    intro:
      "Orientação e acompanhamento de segurados que apresentam incapacidade para o trabalho em decorrência de doenças ou acidentes.",
    detail:
      "Doença ou acidente, isoladamente, não definem o benefício. A orientação observa a incapacidade para o trabalho, a qualidade de segurado e os demais requisitos vigentes, também quando um benefício foi cessado ou negado.",
    topics: [
      "Auxílio por incapacidade temporária (auxílio-doença).",
      "Aposentadoria por incapacidade permanente (aposentadoria por invalidez).",
      "Restabelecimento de benefícios cessados.",
      "Pedidos de prorrogação.",
      "Análise de benefícios indeferidos pelo INSS.",
    ],
    icon: "heart-pulse",
  },
  {
    slug: "aposentadorias",
    title: "Aposentadorias",
    cardTitle: "Aposentadorias",
    summary: "Análise das modalidades e regras previdenciárias.",
    intro:
      "Análise dos requisitos e orientação para concessão de aposentadorias, considerando o histórico profissional e contributivo de cada segurado.",
    detail:
      "As regras variam conforme a espécie, a data de filiação e a atividade exercida, inclusive regras de transição e direitos adquiridos. O atendimento organiza esse histórico para que o pedido, se for o caso, parta de uma leitura clara do extrato.",
    topics: [
      "Aposentadoria por idade urbana e rural.",
      "Aposentadoria por tempo de contribuição.",
      "Aposentadoria pelas regras de transição.",
      "Aposentadoria especial.",
      "Aposentadoria da pessoa com deficiência (PCD).",
      "Aposentadoria híbrida.",
      "Aposentadoria do professor.",
    ],
    icon: "landmark",
  },
  {
    slug: "pensao-por-morte",
    title: "Pensão por morte",
    cardTitle: "Pensão por morte",
    summary: "Proteção previdenciária aos dependentes.",
    intro: "Orientação e acompanhamento dos dependentes de segurados falecidos.",
    detail:
      "A pensão considera a dependência e a qualidade de segurado de quem faleceu. União estável, filhos e benefícios já negados pedem leitura atenta dos documentos da família.",
    topics: [
      "Cônjuges e companheiros.",
      "Filhos menores de 21 anos, observados os requisitos legais.",
      "Filhos inválidos ou com deficiência.",
      "Reconhecimento de união estável para fins previdenciários.",
      "Análise de pensões indeferidas.",
    ],
    icon: "users",
  },
  {
    slug: "planejamento-previdenciario",
    title: "Planejamento previdenciário",
    cardTitle: "Planejamento previdenciário",
    summary: "Organização e planejamento da sua aposentadoria.",
    intro:
      "Estudo individualizado da vida contributiva do segurado, visando identificar as possibilidades de aposentadoria e orientar as contribuições futuras.",
    detail:
      "Planejar é estudar o histórico antes de um pedido precipitado. Simulações ajudam a comparar regras. Elas orientam a decisão e não antecipam a concessão do benefício.",
    topics: [
      "Análise completa do CNIS.",
      "Contagem do tempo de contribuição.",
      "Simulações de aposentadoria.",
      "Identificação da regra mais vantajosa.",
      "Orientação sobre valores e formas de contribuição.",
      "Análise de períodos especiais.",
      "Identificação de pendências previdenciárias.",
    ],
    icon: "clipboard",
  },
  {
    slug: "recursos-e-acoes",
    title: "Recursos administrativos e ações judiciais",
    cardTitle: "Benefício negado pelo INSS",
    summary: "Análise de indeferimentos, recursos e ações judiciais.",
    intro:
      "Atuação na defesa dos direitos previdenciários nas esferas administrativa e judicial.",
    detail:
      "Quando o INSS nega, cessa ou demora, o próximo passo depende do motivo da decisão, dos prazos e das provas. A medida pode ser administrativa ou judicial, conforme o caso.",
    topics: [
      "Benefícios negados pelo INSS.",
      "Recursos perante o Conselho de Recursos da Previdência Social (CRPS).",
      "Restabelecimento de benefícios.",
      "Mandado de segurança por demora excessiva do INSS.",
      "Cumprimento de decisões administrativas.",
      "Ações judiciais para concessão e revisão de benefícios.",
    ],
    icon: "scale",
  },
  {
    slug: "auxilio-reclusao",
    title: "Auxílio-reclusão",
    cardTitle: "Auxílio-reclusão",
    summary: "Orientação aos dependentes de segurados de baixa renda.",
    intro:
      "Análise do direito ao benefício destinado aos dependentes de segurados de baixa renda recolhidos à prisão, observados os requisitos legais.",
    detail:
      "A orientação é dirigida à família e trata dos requisitos da legislação aplicável e da documentação, com a reserva que o tema pede.",
    topics: [
      "Dependentes de segurado recolhido à prisão.",
      "Análise do critério de baixa renda.",
      "Qualidade de segurado e documentação da família.",
      "Benefícios negados ou pendentes de análise.",
    ],
    icon: "user",
  },
  {
    slug: "revisao-de-beneficios",
    title: "Revisão de benefícios",
    cardTitle: "Revisão de benefícios",
    summary: "Verificação de cálculos e de períodos não considerados.",
    intro:
      "Análise de benefícios já concedidos pelo INSS para identificação de possíveis erros administrativos ou de cálculo.",
    detail:
      "Nem todo benefício comporta revisão. O exame dos documentos é que indica se há período, salário ou critério de cálculo a questionar.",
    topics: [
      "Revisão de aposentadorias.",
      "Revisão de pensões por morte.",
      "Revisão do cálculo de benefícios.",
      "Reconhecimento de períodos não considerados pelo INSS.",
    ],
    icon: "file-pen",
  },
  {
    slug: "regularizacao-do-cnis",
    title: "Regularização do CNIS",
    cardTitle: "Regularização do CNIS",
    summary: "Correção de vínculos, contribuições e pendências.",
    intro:
      "Análise e correção de inconsistências no Cadastro Nacional de Informações Sociais.",
    detail:
      "O CNIS é a base que o INSS consulta para enxergar a vida contributiva. Vínculo em aberto, remuneração divergente ou período ausente pode interferir num pedido futuro.",
    topics: [
      "Inclusão e correção de vínculos empregatícios.",
      "Regularização de contribuições.",
      "Correção de remunerações.",
      "Encerramento de vínculos em aberto.",
      "Análise de indicadores e pendências.",
      "Reconhecimento de períodos contributivos.",
    ],
    icon: "file-check",
  },
];

const featuredOrder = [
  "auxilio-acidente",
  "salario-maternidade",
  "bpc-loas",
  "auxilio-doenca",
  "aposentadorias",
  "pensao-por-morte",
  "planejamento-previdenciario",
  "recursos-e-acoes",
];

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}

export function featuredAreas() {
  return featuredOrder.map((slug) => areas.find((area) => area.slug === slug)!);
}

export function relatedAreas(slug: string, count = 3) {
  const index = areas.findIndex((area) => area.slug === slug);
  const list: Area[] = [];
  for (let step = 1; list.length < count && step < areas.length; step += 1) {
    list.push(areas[(index + step) % areas.length]);
  }
  return list;
}
