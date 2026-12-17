export const openingData = {
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "2027 (jan–jun)",
  client: "Recanto da Pizza × V4 Company"
};

export interface FunnelStepMetric {
  label: string;
  volume: string;
  rate: string;
  barShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
  fullWidth?: boolean;
}

export const performance2026Data = {
  eyebrow: "01 · Faturamento, Contas de Mídia & Resultados de 2026",
  title: "Faturamento & Mídia 2026",
  subtitle: "Meta Ads (CA Recanto, 28/07–15/12) + Google Ads (novembro a 16/12).",
  featuredRevenue: {
    eyebrow: "Faturamento Atribuído · Cardápio Digital",
    numericValue: 220867.50,
    decimals: 2,
    prefix: "R$ ",
    suffix: "",
    unitNote: "2.407 compras · Ticket R$ 91,76 · ROAS 16,4x · CPA R$ 5,59.",
    goalTitle: "Comparativo meta mensal (R$ 60 mil/mês)",
    goalPercent: 102,
    goalNote: "(novembro: R$ 61.024,80)",
    goalLabel: "Recorde do projeto em novembro: 655 pedidos (agosto 438, setembro 560, outubro 589)"
  },
  funnelComparison: {
    title: "Funil Cardápio Digital (28/07–15/12)",
    subtitle: "2.407 compras atribuídas · Faturamento R$ 220.867,50 · Ticket R$ 91,76 · ROAS 16,4x · CPA R$ 5,59",
    rows: [
      {
        label: "Abertura do cardápio",
        volume: "7.898",
        rate: "—",
        barShare: 100
      },
      {
        label: "Adição ao carrinho",
        volume: "4.876",
        rate: "61,7%",
        barShare: 61.7
      },
      {
        label: "Checkout",
        volume: "4.280",
        rate: "87,8%",
        barShare: 87.8
      },
      {
        label: "Compra",
        volume: "2.407",
        rate: "56,2%",
        barShare: 56.2
      }
    ] as FunnelStepMetric[]
  },
  cards: [
    {
      label: "Investimento",
      value: "R$ 13.463,05",
      detail: "Meta Ads, CA Recanto (28/07–15/12)",
      fillPercent: 90
    },
    {
      label: "Impressões",
      value: "1.968.092",
      detail: "Entrega em Meta Ads",
      fillPercent: 95
    },
    {
      label: "Alcance / Freq.",
      value: "112.157",
      detail: "Frequência 17,55",
      fillPercent: 82
    },
    {
      label: "Cliques / CTR",
      value: "27.601",
      detail: "CTR 1,40% (cliques no link)",
      fillPercent: 84
    },
    {
      label: "CPC / CPM",
      value: "R$ 0,49",
      detail: "CPM R$ 6,84",
      fillPercent: 78
    },
    {
      label: "ROAS & CPA",
      value: "16,4x",
      detail: "CPA R$ 5,59 · Ticket R$ 91,76",
      fillPercent: 96,
      subLabel: "2.407 compras no cardápio digital"
    },
    {
      label: "Google Ads (Maps)",
      value: "2.013 cliques",
      detail: "R$ 686,56 investidos · 33.306 impressões · CTR 6,04% · CPC R$ 0,34",
      fillPercent: 74,
      fullWidth: true
    }
  ] as PerformanceCardMetric[]
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "02 · Criativos Campeões & Provas Visuais",
  title: "Os 3 Melhores Criativos de 2026",
  subtitle: "Os três criativos de maior impacto em alcance, volume de compras e retorno sobre investimento.",
  creatives: [
    {
      id: "win-rodizio-pizza",
      badge: "Criativo #01 · Volume de Compras",
      title: "Rodízio de Pizza",
      offerTested: "Close da pizza recém-saída do forno chamando para o rodízio. Um terço de todas as compras do projeto saiu deste vídeo.",
      visualStat: "818 compras",
      visualPercent: 95,
      imageSrc: "/assets/aistudio/image_8d9faec0.png",
      imageAlt: "Criativo Recanto da Pizza — Rodízio de Pizza",
      metrics: [
        { label: "Valor de conversão atribuído", value: "R$ 73.123,85" },
        { label: "ROAS", value: "30,06x" },
        { label: "Impressões", value: "429.312" },
        { label: "Custo por compra", value: "R$ 2,97" }
      ]
    },
    {
      id: "win-mesa-recanto",
      badge: "Criativo #02 · Alcance & Conversão",
      title: "Mesa do Recanto (vídeo Cardápio)",
      offerTested: "Cliente à mesa no salão, com narração sobre a massa. Números dos três principais conjuntos de venda, com custo baixo em todos.",
      visualStat: "540 compras",
      visualPercent: 92,
      imageSrc: "/assets/aistudio/image_a0e29f2b.png",
      imageAlt: "Criativo Recanto da Pizza — Mesa do Recanto (massa leve)",
      metrics: [
        { label: "Valor de conversão atribuído", value: "R$ 49.596,95" },
        { label: "ROAS", value: "31,44x" },
        { label: "Impressões", value: "249.943" },
        { label: "Custo por compra", value: "R$ 2,92" }
      ]
    },
    {
      id: "win-pizza-doce",
      badge: "Criativo #03 · Maior Retorno",
      title: "Pizza Doce (Morango com Chocolate)",
      offerTested: "Vídeo de produto com o maior retorno entre os criativos de escala.",
      visualStat: "ROAS 34,20x",
      visualPercent: 98,
      imageSrc: "/assets/aistudio/image_1f0f5226.png",
      imageAlt: "Criativo Recanto da Pizza — Pizza Doce (Morango com Chocolate)",
      metrics: [
        { label: "Faturamento atrelado", value: "R$ 27.705,60" },
        { label: "ROAS atribuído", value: "34,20x" },
        { label: "Compras registradas", value: "296" },
        { label: "Custo por compra", value: "R$ 2,74" }
      ]
    }
  ] as CreativeWin[]
};

export interface LearningPointItem {
  title: string;
  detail: string;
}

export const learningsSectionData = {
  eyebrow: "03 · Aprendizados",
  title: "O Que Funcionou Bem × O Que Não Funcionou",
  subtitle: "Principais aprendizados de mídia, segmentação e operação em 2026.",
  workedWell: {
    tag: "Validado em 2026",
    title: "Funcionou bem",
    points: [
      {
        title: "Vídeo de produto bem de perto (rodízio e pizza doce)",
        detail: "1.114 compras com R$ 3.242,62 investidos, ROAS 31x. Quase metade das vendas do projeto."
      },
      {
        title: "Público aberto a 2 km da loja",
        detail:
          "Foi a base do resultado. O principal conjunto fechou com ROAS 29,8x e CPA de R$ 3,04 (1.312 compras). Na expansão de 2 a 7 km, o CPA subiu para R$ 4,72."
      }
    ] as LearningPointItem[]
  },
  didNotWork: {
    tag: "Pontos de Atenção",
    title: "Não funcionou",
    points: [
      {
        title: "Topo de funil levando para o cardápio",
        detail: "R$ 4.353,54 investidos e 43 compras, ROAS 0,9x. Foi pausado e trocado por visualização de vídeo."
      },
      {
        title: "Promoção que exige montar grupo (Verde e Sobrenome Silva)",
        detail: "Teve compartilhamento, mas pouca gente na mesa. O Desafio dos Stories, que qualquer cliente faz sozinho, foi a ação de salão com maior adesão."
      }
    ] as LearningPointItem[]
  }
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "04 · Volume de Entregas 2026",
  title: "Volume de Entregas 2026",
  subtitle: "Frentes, volume de mídia e entregas realizadas ao longo do projeto em 2026.",
  phases: [
    {
      label: "Campanhas Meta",
      value: "6",
      detail: "Vendas, topo de funil, visualização de vídeo, Instagram e reserva de mesa, com 61 anúncios."
    },
    {
      label: "Impressões entregues",
      value: "1,97 mi",
      detail: "112 mil pessoas alcançadas e 27.601 cliques no link (28/07–15/12)."
    },
    {
      label: "Compras no Cardápio Digital",
      value: "2.407",
      detail: "R$ 220,9 mil atribuídos, ROAS 16,4x, CPA R$ 5,59."
    },
    {
      label: "Salão",
      value: "2 captações & 1 visita",
      detail: "Gravações em 18/08 e 04/11 e visita estratégica em 16/09."
    }
  ] as TimelinePhaseItem[]
};

export interface NewIdeaItem {
  id: string;
  number: string;
  title: string;
  whatItIs: string;
  copy?: string;
}

export interface InnovationFront {
  id: string;
  frontLabel: string;
  frontTitle: string;
  ideas: NewIdeaItem[];
}

export const goals2027Data = {
  eyebrow: "05 · Visão 2027, Metas & Novas Ideias",
  title: "Visão 2027, Metas & Novas Ideias",
  expansion: {
    targetRevenue: 80,
    mediaBudget: "R$ 5.000 mensais (R$ 4.500 Meta + R$ 500 Google)",
    cpaLabel: "CPA abaixo de R$ 6"
  },
  newIdeasSection: {
    eyebrow: "Inovações & Novas Frentes 2027",
    title: "60% do faturamento entra de sexta a domingo. 2027 é sobre encher a casa de terça a quinta.",
    fronts: [
      {
        id: "frente-1",
        frontLabel: "Frente 1",
        frontTitle: "Encher terça, quarta e quinta (sem tocar no sábado)",
        ideas: [
          {
            id: "quinta-jogos-mezanino",
            number: "02",
            title: "Quinta de Jogos no Mezanino",
            whatItIs:
              "Mesas com Uno e jogos de tabuleiro no mezanino, mais um mural com as fotos dos clientes. A foto postada nos stories segue valendo no desafio.",
            copy:
              "O mezanino já existe e sobra espaço no meio da semana. Com jogo na mesa, a família tem motivo para vir e para ficar mais."
          }
        ]
      },
      {
        id: "frente-2",
        frontLabel: "Frente 2",
        frontTitle: "Novas receitas com a estrutura que já existe",
        ideas: [
          {
            id: "sabor-do-mes",
            number: "03",
            title: "Sabor do Mês",
            whatItIs:
              "Uma pizza nova por mês, só naquele mês, no salão e no delivery. O cliente vota nos stories e a mais pedida do semestre entra no cardápio.",
            copy:
              "Produto novo protege o faturamento e dá um motivo para o cliente antigo pedir de novo. A massa e o forno são os mesmos."
          },
          {
            id: "tablets-que-se-pagam",
            number: "04",
            title: "Tablets que se Pagam",
            whatItIs:
              "As telas de descanso dos tablets das mesas viram espaço de anúncio para 3 parceiros locais que não concorrem, como internet, academia e farmácia.",
            copy:
              "A tela já está na frente do cliente durante todo o jantar. Em 2027 ela passa a gerar receita."
          }
        ]
      },
      {
        id: "frente-3",
        frontLabel: "Frente 3",
        frontTitle: "Retenção da base (21 mil clientes cadastrados, 8,4 mil inativos)",
        ideas: [
          {
            id: "volta-pro-recanto",
            number: "05",
            title: "Volta pro Recanto",
            whatItIs:
              "Mensagem automática no WhatsApp para quem largou o carrinho (cerca de 600 no último fechamento) e para quem parou de pedir, com convite de retorno em segmentação isolada."
          }
        ]
      },
      {
        id: "frente-4",
        frontLabel: "Frente 4",
        frontTitle: "Marca e gestão",
        ideas: [
          {
            id: "cardapio-digital-novo",
            number: "06",
            title: "Cardápio Digital Novo",
            whatItIs:
              "Escolha da nova plataforma até 15/01, com atendimento no WhatsApp, pós-venda automático das reservas e a origem de cada pedido registrada.",
            copy:
              "Hoje a gente sabe quanto o anúncio vende. Com o cardápio novo, vamos saber também quem volta, quando volta e o que pede."
          }
        ]
      }
    ] as InnovationFront[],
    roadmapLayers: {
      startsJanuary: "Crachá Premiado, Volta pro Recanto e Cardápio Digital Novo."
    }
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "O Forno Voltou",
    campaigns: [
      {
        title: "O Forno Voltou",
        period: "05–17/01",
        fields: [
          { label: "Objetivo e oferta", value: "Reabertura e recompra da base com 2 pizzas grandes + refri 2L grátis, terça e quarta" },
          { label: "Canal / segmentação", value: "Meta (2 km) + WhatsApp para a base" },
          { label: "Criativo", value: "Vídeo do forno a lenha sendo aceso e a primeira pizza do ano saindo" }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Carnaval em Casa",
    campaigns: [
      {
        title: "Carnaval em Casa",
        period: "02–09/02",
        fields: [
          { label: "Objetivo e oferta", value: "Combo de delivery para quem fica na cidade; por mais R$ 15, leva uma broto doce" },
          { label: "Canal / segmentação", value: "Meta (2 km e expansão até 7 km) + Google" },
          { label: "Criativo", value: "Família no sofá, caixa abrindo e queijo esticando nos primeiros 3 segundos" }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Mês Delas & Páscoa Doce",
    campaigns: [
      {
        title: "Mês Delas",
        period: "02–31/03",
        fields: [
          { label: "Objetivo e oferta", value: "Homenagem ao mês da mulher: soda italiana por conta da casa para elas no rodízio, de terça a quinta" },
          { label: "Canal / segmentação", value: "Meta + WhatsApp" },
          { label: "Criativo", value: "Amigas, mães e filhas à mesa, com a soda em destaque" }
        ]
      },
      {
        title: "Páscoa Doce",
        period: "16–28/03",
        fields: [
          { label: "Objetivo e oferta", value: "Pizza doce de morango com chocolate como sobremesa da família (casa fechada na Sexta-feira Santa, 26/03)" },
          { label: "Canal / segmentação", value: "Meta" },
          { label: "Criativo", value: "Nova versão do vídeo da pizza doce, campeão de retorno em 2026" }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Quinta de Jogos no Mezanino",
    campaigns: [
      {
        title: "Quinta de Jogos no Mezanino",
        period: "01–30/04",
        fields: [
          {
            label: "Objetivo e oferta",
            value: "Puxar movimento às quintas no salão com rodízio, mesas de Uno e jogos de tabuleiro no mezanino, mural de fotos e participação no Desafio dos Stories"
          },
          { label: "Canal / segmentação", value: "Meta (2 km, público aberto local e famílias) + base WhatsApp" },
          { label: "Criativo", value: "Vídeo curto com clientes jogando no mezanino, pizza saindo do forno e foto no mural valendo no Desafio dos Stories" }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia das Mães & 22 Anos de Recanto",
    campaigns: [
      {
        title: "Dia das Mães",
        period: "01–09/05",
        fields: [
          { label: "Objetivo e oferta", value: "Jantar em família no salão com reserva de mesa pelo WhatsApp + broto doce para a mãe" },
          { label: "Canal / segmentação", value: "Meta + base" },
          { label: "Criativo", value: "Mãe e família à mesa com reserva garantida" },
          { label: "Verba", value: "R$ 1.000", highlight: true }
        ]
      },
      {
        title: "22 Anos de Recanto",
        period: "11–23/05",
        fields: [
          { label: "Objetivo e oferta", value: "Semana de aniversário com condição especial no rodízio de terça a quinta e festa na sexta, 21/05" },
          { label: "Canal / segmentação", value: "Meta + WhatsApp + Instagram" },
          { label: "Criativo", value: "História da casa desde 2005, com equipe e clientes antigos; Desafio dos Stories valendo rodízio" },
          { label: "Verba", value: "R$ 1.000", highlight: true }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Semana dos Namorados",
    campaigns: [
      {
        title: "Semana dos Namorados",
        period: "01–12/06",
        fields: [
          { label: "Objetivo e oferta", value: "Rodízio de casal com reserva antecipada de terça a quinta e combo a dois no delivery de sábado, 12/06" },
          { label: "Canal / segmentação", value: "Meta casais 25–50 com segmentação para reserva de mesa" },
          { label: "Criativo", value: "Mesa a dois, forno a lenha ao fundo e pizza doce para fechar" },
          { label: "Verba", value: "R$ 1.200", highlight: true }
        ]
      }
    ]
  }
];

export const premisesAndRisksData = {
  eyebrow: "07 · Premissas & Riscos",
  title: "Lado Recanto & Lado V4",
  subtitle: "Premissas operacionais e riscos mapeados para sustentar a escala de Jan–Jun/2027.",
  clientSide: {
    title: "Lado Recanto",
    points: [
      "Pix do Meta pago toda terça, para a campanha não parar.",
      "Decisão do cardápio digital até 15/01.",
      "Agilidade nas gravações mensais e envio de vídeos novos do forno, rodízio e salão.",
      "Equipe de salão e cozinha alinhada às ações de terça a quinta (Quinta de Jogos, Sabor do Mês e Desafio dos Stories).",
      "Aprovação antecipada das ofertas sazonais e envio dos números reais de faturamento para o fechamento mensal."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "Renovar criativos todo mês para baixar a frequência dos anúncios.",
      "Overview semanal de métricas (sexta) e fecha mês mensal.",
      "Otimizações e análises constantes das campanhas no Meta Ads e Google Ads.",
      "Direcionamento criativo das captações e copys das campanhas."
    ]
  }
};

export interface DeliveryRowItem {
  month: string;
  what: string;
  who: string;
  when: string;
}

export const deliveriesTableData = {
  eyebrow: "08 · Roadmap & Dependências — Jan–Jun/2027",
  title: "Roadmap de Entregas",
  subtitle: "Entregas planejadas, responsáveis e prazos alinhados ao plano de campanhas de janeiro a junho de 2027.",
  rows: [
    {
      month: "Janeiro",
      what: "Reabertura \"O Forno Voltou\" + nova captação no salão + Crachá Premiado (1 vídeo e 1 estático) + escolha do cardápio digital",
      who: "Ricardo + V4",
      when: "05–31/01"
    },
    {
      month: "Fevereiro",
      what: "Carnaval em Casa (combo delivery + broto doce) + recuperação de carrinho no ar + primeiro Sabor do Mês",
      who: "Ricardo + V4",
      when: "02–28/02"
    },
    {
      month: "Março",
      what: "Mês Delas (soda italiana de terça a quinta) + Páscoa Doce (nova versão do vídeo campeão)",
      who: "Ricardo + V4",
      when: "02–31/03"
    },
    {
      month: "Abril",
      what: "Véspera de Feriado (rodízio de casal em Tiradentes) + estreia da Quinta de Jogos + parceiros dos tablets",
      who: "Ricardo + V4",
      when: "13–30/04"
    },
    {
      month: "Maio",
      what: "Dia das Mães (reservas via WhatsApp) + 22 Anos de Recanto (semana de aniversário e festa em 21/05)",
      who: "Ricardo + V4",
      when: "01–23/05"
    },
    {
      month: "Junho",
      what: "Semana dos Namorados (reserva antecipada e combo a dois) e fechamento do semestre",
      who: "todos",
      when: "01–30/06"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  headline: "Muito obrigado!",
  subheadline:
    "Nos vemos em 2027 com o forno aceso e a casa cheia de terça a domingo, rumo a R$ 80 mil/mês no cardápio digital e à casa sempre acima de R$ 600 mil/mês.",
  subtext:
    "Recanto da Pizza × V4 Company · Retrospectiva 2026 & Planejamento 2027 (jan–jun)."
};
