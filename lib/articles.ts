export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  areaSlug: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "beneficio-negado-pelo-inss",
    title: "Benefício negado pelo INSS: o que a decisão ajuda a enxergar",
    excerpt:
      "O indeferimento registra os motivos do INSS. Ler essa decisão com calma é o primeiro passo para organizar documento, prazo e caminho.",
    date: "2026-12-15",
    areaSlug: "recursos-e-acoes",
    blocks: [
      {
        type: "p",
        text: "Receber uma negativa do INSS costuma vir acompanhado de pressa e de dúvida. A carta, porém, é também um mapa: ela diz o que a autarquia analisou e o motivo pelo qual não reconheceu o pedido naquele momento.",
      },
      {
        type: "h2",
        text: "A decisão explica o motivo",
      },
      {
        type: "p",
        text: "Os fundamentos variam. Às vezes falta um vínculo no extrato. Às vezes a perícia concluiu pela capacidade de trabalho. Às vezes o INSS entendeu que não houve carência, qualidade de segurado ou dependência. Cada motivo pede uma leitura diferente.",
      },
      {
        type: "p",
        text: "Por isso, o documento da decisão importa tanto quanto a palavra “indeferido”. Sem ele, fica difícil saber se o próximo passo é completar prova, pedir reconsideração, recorrer ao Conselho de Recursos da Previdência Social ou avaliar a via judicial.",
      },
      {
        type: "h2",
        text: "Prazo não é detalhe",
      },
      {
        type: "p",
        text: "Recursos e outras medidas têm prazos definidos na legislação. Em regra, a própria decisão ou a intimação indica o marco. Deixar o prazo passar pode fechar um caminho administrativo, ainda que existam outras providências conforme o caso.",
      },
      {
        type: "ul",
        items: [
          "Guarde a carta ou o extrato da decisão no Meu INSS.",
          "Anote a data em que você tomou ciência.",
          "Separe CNIS, documentos de identidade e as provas ligadas ao motivo da negativa.",
          "Evite protocolar um pedido novo sem entender o que foi negado.",
        ],
      },
      {
        type: "h2",
        text: "Orientação antes de repetir o pedido",
      },
      {
        type: "p",
        text: "Repetir o mesmo requerimento, com os mesmos documentos, muitas vezes reproduz o mesmo resultado. Uma análise técnica compara o motivo do indeferimento com o histórico contributivo e com as provas disponíveis. Dessa comparação é que se vê se há elemento novo, erro de leitura do INSS ou matéria para recurso.",
      },
      {
        type: "p",
        text: "Nada disso antecipa concessão. Há negativas corretas, negativas que pedem complemento de prova e negativas que merecem discussão. Distinguir essas situações é o trabalho da orientação.",
      },
    ],
  },
  {
    slug: "por-que-revisar-o-cnis",
    title: "Por que revisar o CNIS antes de requerer um benefício",
    excerpt:
      "O extrato previdenciário reúne vínculos e contribuições. Uma inconsistência silenciosa pode mudar a leitura de um pedido.",
    date: "2026-12-15",
    areaSlug: "regularizacao-do-cnis",
    blocks: [
      {
        type: "p",
        text: "O Cadastro Nacional de Informações Sociais, o CNIS, é o retrato que o INSS consulta da vida de trabalho e de contribuição. Aposentadoria, salário-maternidade, pensão e benefícios por incapacidade passam, de modos diferentes, por esse extrato.",
      },
      {
        type: "h2",
        text: "O que o extrato costuma mostrar",
      },
      {
        type: "ul",
        items: [
          "Vínculos de emprego, com datas de início e fim.",
          "Remunerações informadas ao longo do tempo.",
          "Contribuições como contribuinte individual, facultativo ou MEI.",
          "Indicadores e pendências que pedem documento.",
        ],
      },
      {
        type: "p",
        text: "Um vínculo que permanece aberto, um salário que não bate com a carteira, um período rural sem registro ou uma contribuição recolhida em atraso podem não aparecer como você espera. O INSS analisa o que está lançado. Se o lançamento estiver incompleto, o pedido nasce torto.",
      },
      {
        type: "h2",
        text: "Corrigir é diferente de inventar tempo",
      },
      {
        type: "p",
        text: "Regularizar o CNIS significa aproximar o cadastro dos documentos reais: carteira de trabalho, contracheques, guias, certidões e comprovantes. Não se trata de criar período inexistente. Trata-se de fazer constar, com prova, o que a lei permite reconhecer.",
      },
      {
        type: "p",
        text: "Esse cuidado vale antes da aposentadoria e também antes de outros benefícios. Uma pessoa que pede salário-maternidade, auxílio por incapacidade ou pensão pode esbarrar numa pendência antiga do extrato.",
      },
      {
        type: "h2",
        text: "Quando fazer essa leitura",
      },
      {
        type: "p",
        text: "Quanto mais cedo o extrato é lido, mais tempo há para reunir papel e, se for o caso, ajustar contribuições futuras. No planejamento previdenciário, o CNIS é o ponto de partida da contagem e das simulações. A simulação bem feita declara as premissas. Ela não substitui a decisão do INSS.",
      },
    ],
  },
  {
    slug: "bpc-loas-visao-geral",
    title: "BPC/LOAS: o benefício assistencial em linhas gerais",
    excerpt:
      "O BPC ampara idosos e pessoas com deficiência em situação de vulnerabilidade. Ele segue regras próprias, distintas das aposentadorias.",
    date: "2026-12-15",
    areaSlug: "bpc-loas",
    blocks: [
      {
        type: "p",
        text: "O Benefício de Prestação Continuada, conhecido como BPC ou LOAS, integra a assistência social. O nome já indica a diferença prática mais importante: ele não é uma aposentadoria e não exige uma vida de contribuições ao INSS.",
      },
      {
        type: "h2",
        text: "A quem a lei se dirige",
      },
      {
        type: "p",
        text: "Em linhas gerais, o benefício se destina a pessoas idosas, a partir de 65 anos, e a pessoas com deficiência de qualquer idade, quando a situação socioeconômica familiar preenche os critérios legais. Crianças e adultos com deficiência, inclusive no espectro autista, podem ser avaliados dentro dessas regras, conforme o caso.",
      },
      {
        type: "p",
        text: "A deficiência, para esse fim, é compreendida a partir do impedimento de longo prazo e dos seus efeitos na vida da pessoa. A idade, por sua vez, segue o marco legal. As duas hipóteses pedem documentos diferentes.",
      },
      {
        type: "h2",
        text: "A renda da família entra na análise",
      },
      {
        type: "p",
        text: "A legislação prevê critério socioeconômico. A forma de olhar o grupo familiar, as despesas e os benefícios já recebidos por alguém da casa tem regra própria e jurisprudência. Por isso, um cálculo feito de memória, somando todos os rendimentos e dividindo por todos os moradores, pode não retratar a análise aplicável ao caso.",
      },
      {
        type: "p",
        text: "CadÚnico e documentos de composição familiar costumam ser pedidos. Manter o cadastro atualizado evita desencontro com a realidade da casa.",
      },
      {
        type: "h2",
        text: "Negado, suspenso ou cessado",
      },
      {
        type: "p",
        text: "O BPC pode ser indeferido, suspenso ou cessado. Cada uma dessas situações tem motivo e caminho próprios: complementar avaliação, esclarecer a renda, atualizar cadastro ou discutir a decisão. A carta do INSS continua sendo a referência do que foi decidido.",
      },
      {
        type: "p",
        text: "Como em qualquer benefício, a orientação individual vem antes de uma expectativa de resultado. O BPC existe para proteger quem preenche requisitos de dignidade definidos em lei, e a prova desses requisitos é parte do pedido.",
      },
    ],
  },
  {
    slug: "beneficios-por-incapacidade",
    title: "Auxílio-doença e aposentadoria por invalidez: leituras diferentes da incapacidade",
    excerpt:
      "Os dois benefícios tratam da relação entre saúde e trabalho. A extensão da incapacidade e os requisitos legais é que os distinguem.",
    date: "2026-12-15",
    areaSlug: "auxilio-doenca",
    blocks: [
      {
        type: "p",
        text: "Quando a saúde impede o trabalho, o vocabulário previdenciário parece se repetir: auxílio-doença, auxílio por incapacidade temporária, aposentadoria por invalidez, aposentadoria por incapacidade permanente. Os nomes novos e os antigos convivem nas conversas e nas cartas do INSS.",
      },
      {
        type: "h2",
        text: "Temporária e permanente",
      },
      {
        type: "p",
        text: "O auxílio por incapacidade temporária, ainda amplamente chamado de auxílio-doença, se liga à impossibilidade de trabalhar por um período, com perspectiva de recuperação ou de reavaliação. A aposentadoria por incapacidade permanente considera a incapacidade total e permanente para o trabalho, nos termos da lei aplicável ao caso.",
      },
      {
        type: "p",
        text: "Essa distinção não se faz só pelo nome da doença. Entram a atividade habitual, os laudos, a perícia e a possibilidade de reabilitação, quando a legislação a exige. Duas pessoas com o mesmo diagnóstico podem ter desfechos diferentes.",
      },
      {
        type: "h2",
        text: "Requisitos além do laudo",
      },
      {
        type: "p",
        text: "Além da avaliação médica, o INSS observa qualidade de segurado e demais requisitos legais, como a carência, com as exceções previstas para algumas situações. Um laudo bem descrito ajuda. Ele não substitui a condição de segurado nem corrige, sozinho, um extrato desatualizado.",
      },
      {
        type: "ul",
        items: [
          "Benefício cessado na perícia de revisão.",
          "Pedido de prorrogação quando a recuperação não ocorreu.",
          "Indefimento logo no primeiro requerimento.",
          "Sequela que permanece depois da alta e pode dialogar com o auxílio-acidente.",
        ],
      },
      {
        type: "h2",
        text: "Alta e sequela",
      },
      {
        type: "p",
        text: "A alta médica do INSS afirma, na visão da perícia, que a incapacidade temporária não permanece. Se o trabalho habitual continua limitado por uma sequela permanente, o tema pode ser outro: o auxílio-acidente, de natureza indenizatória. São benefícios com funções diferentes, e a passagem de um para o outro depende de requisitos próprios.",
      },
      {
        type: "p",
        text: "Levar exames ao atendimento, em vez de espalhá-los numa mensagem aberta, também protege um dado sensível. A análise precisa do documento, no momento certo.",
      },
    ],
  },
  {
    slug: "planejamento-previdenciario",
    title: "Planejamento previdenciário: organizar a vida contributiva com método",
    excerpt:
      "Planejar é ler o histórico, comparar regras e orientar os próximos recolhimentos. A simulação esclarece caminhos. Ela não concede o benefício.",
    date: "2026-12-15",
    areaSlug: "planejamento-previdenciario",
    blocks: [
      {
        type: "p",
        text: "Muitas pessoas chegam à aposentadoria no mês em que decidem parar de trabalhar, e só então abrem o CNIS. O planejamento inverte essa ordem: primeiro se entende o histórico, depois se escolhe quando e como contribuir ou requerer.",
      },
      {
        type: "h2",
        text: "O que o estudo costuma incluir",
      },
      {
        type: "ul",
        items: [
          "Leitura do CNIS e dos documentos que o sustentam.",
          "Contagem do tempo de contribuição já reconhecido e do que depende de prova.",
          "Identificação de períodos especiais, rurais ou de professor, quando existirem.",
          "Comparação entre regras de transição e demais hipóteses legais.",
          "Orientação sobre forma e valor de contribuições futuras.",
        ],
      },
      {
        type: "p",
        text: "A reforma da Previdência tornou essa comparação mais necessária. Direitos adquiridos, regras de transição e a regra permanente não entregam o mesmo resultado para todas as trajetórias. Idade, tempo, sexo, categoria e atividade mudam a conta.",
      },
      {
        type: "h2",
        text: "Simulação não é promessa",
      },
      {
        type: "p",
        text: "Uma simulação séria mostra premissas: o que já está no extrato, o que depende de documento e qual regra foi usada. Se uma pendência do CNIS for resolvida de outro modo, o número muda. Se o INSS discordar de um período, o número muda. Por isso, o planejamento é uma orientação fundamentada, não um certificado de concessão.",
      },
      {
        type: "h2",
        text: "Para quem ainda vai contribuir",
      },
      {
        type: "p",
        text: "Autônomos, MEI e segurados facultativos frequentemente precisam decidir código, alíquota e competência. Recolher sem um critério pode deixar buraco de carência ou de tempo. Recolher com critério, depois de ver o extrato, aproxima a contribuição do objetivo da pessoa.",
      },
      {
        type: "p",
        text: "O mesmo estudo serve a quem está perto de requerer e a quem quer apenas saber o que falta. Nos dois casos, a história contributiva merece ser lida inteira, com os documentos ao lado.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function readingMinutes(article: Article) {
  const words = article.blocks
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}
