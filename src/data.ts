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
  subtitle: "Principais aprendizados de mídia, segmentação, conteúdo e operação em 2026.",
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
      },
      {
        title: "Gente da casa na tela e Desafio do Story no salão",
        detail:
          "Equipe e clientes geraram 72% dos comentários no Instagram (169 de 236 em 4 posts) e os desafios puxaram 65% dos compartilhamentos (810 de 1.247), com o Story liderando a adesão na mesa por pedir só um celular."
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
        detail:
          "Teve compartilhamento (193 e 157 no lançamento), mas pouca gente na mesa. O Desafio dos Stories, que qualquer grupo faz no celular na hora, assumiu o lugar em 2027."
      },
      {
        title: "Oferta isolada no feed e Reels sem gancho",
        detail:
          "Cupom de 10% isolado ficou em 1.605 e 793 visualizações, e Reels sem pessoa/pergunta no 1º segundo registrou 1.730 views/post (contra 4.388 do Carrossel). Em 2027, toda oferta entra em história ou trend."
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
            id: "desafio-story-mensal",
            number: "01",
            title: "Um Desafio do Story por Mês (5 Amigos, 1 Rodízio Grátis)",
            whatItIs:
              "Um desafio temático por mês de terça a quinta, sempre com 5 amigos no salão postando story marcando @recantodapizza__ e ganhando 1 rodízio grátis: Desafio do Story (jan), Desafio do Bloco (fev), Desafio Marca Ela (mar), Desafio da Revanche (abr) e Desafio Mãe na Mesa (mai).",
            copy:
              "65% dos compartilhamentos do perfil vieram de desafios. O Story foi o que mais deu resposta no salão porque pede só um celular e liga o social direto às campanhas do tráfego."
          },
          {
            id: "quinta-jogos-mezanino",
            number: "02",
            title: "Quinta de Jogos no Mezanino + Desafio da Revanche",
            whatItIs:
              "Mesas com Uno e jogos de tabuleiro no mezanino, mais um mural com as fotos dos clientes. Em abril estreia o Desafio da Revanche às quintas: 5 amigos jogam uma partida, postam o placar marcando o Recanto e ganham 1 rodízio — quem perde escolhe o próximo sabor.",
            copy:
              "O mezanino já existe e sobra espaço no meio da semana. Com jogo na mesa e revanche entre amigos, a família tem motivo para vir, ficar mais e já combinar a volta."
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
              "Uma pizza nova por mês, só naquele mês, no salão e no delivery — com votação nos Stories (estreia em 05/02 e lançamento em 13/02). A mais pedida do semestre entra no cardápio.",
            copy:
              "Produto novo protege o faturamento e dá um motivo para o cliente antigo votar nos Stories e pedir de novo. A massa e o forno são os mesmos."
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
          },
          {
            id: "gente-do-recanto",
            number: "07",
            title: "Gente do Recanto & Captação Unificada",
            whatItIs:
              "Captação com roteiro único usada no social e no tráfego, com equipe na tela (GD, garçons, cozinha), histórias desde 2005, influenciadoras locais e carrosséis respondendo dúvidas repetidas do Direct.",
            copy:
              "72% dos comentários vieram de gente e história. Quando o mesmo roteiro alimenta o orgânico e os anúncios, o perfil engaja e a campanha converte mais barato."
          }
        ]
      }
    ] as InnovationFront[]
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
    focusTitle: "O Forno Voltou & Desafio do Story",
    campaigns: [
      {
        title: "O Forno Voltou",
        period: "05–17/01",
        fields: [
          { label: "Objetivo e oferta", value: "Reabertura e recompra da base com 2 pizzas grandes + refri 2L grátis, terça e quarta (cupom BEMVINDO10 em validação)" },
          { label: "Canal / segmentação", value: "Meta (2 km) + WhatsApp para a base + publicação coordenada com o social em 05/01" },
          { label: "Criativo", value: "Vídeo do forno a lenha sendo aceso e a primeira pizza do ano saindo + Reels \"Voltamos!\"" }
        ]
      },
      {
        title: "Desafio do Story",
        period: "12–28/01 · ter a qui",
        fields: [
          { label: "Objetivo e oferta", value: "Junta 5 amigos no salão, cada um posta 1 story na mesa marcando @recantodapizza__; mostrou ao garçom, 1 rodízio sai de graça (não cumulativo)" },
          { label: "Canal / segmentação", value: "Instagram orgânico (13 posts no feed) + Stories diários + atendimento de salão" },
          { label: "Criativo", value: "Calendário da turma + Desafio (12/01), Não ignore os sinais (27/01) e Ranking dos desafios (30/01)" }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Carnaval em Casa & Desafio do Bloco",
    campaigns: [
      {
        title: "Carnaval em Casa",
        period: "02–09/02",
        fields: [
          { label: "Objetivo e oferta", value: "Combo de delivery para quem fica na cidade; por mais R$ 15, leva uma broto doce (e votação/estreia do 1º Sabor do Mês em 05 e 13/02)" },
          { label: "Canal / segmentação", value: "Meta (2 km e expansão até 7 km) + Google + Instagram (12 posts no feed)" },
          { label: "Criativo", value: "Família no sofá, caixa abrindo e queijo esticando nos primeiros 3 segundos + criativo \"Bloco do Sofá\" (03/02)" }
        ]
      },
      {
        title: "Desafio do Bloco",
        period: "02–25/02 · ter a qui",
        fields: [
          { label: "Objetivo e oferta", value: "Junta 5 amigos no salão, inventa o nome do bloco, cada um posta um story marcando o Recanto e ganha 1 rodízio de graça" },
          { label: "Canal / segmentação", value: "Instagram orgânico + Stories diários + equipe de salão" },
          { label: "Criativo", value: "\"Qual é o nome do seu bloco?\" (02/02) e compilado com os melhores nomes no feed em 16/02" }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Mês Delas, Páscoa Doce & Desafio Marca Ela",
    campaigns: [
      {
        title: "Mês Delas",
        period: "02–31/03",
        fields: [
          { label: "Objetivo e oferta", value: "Homenagem ao mês da mulher: soda italiana por conta da casa para elas no rodízio, de terça a quinta" },
          { label: "Canal / segmentação", value: "Meta + WhatsApp + Instagram orgânico (post \"Soda por nossa conta\" em 06/03)" },
          { label: "Criativo", value: "Amigas, mães e filhas à mesa, com a soda em destaque + Reels \"As mulheres do Recanto\" (04/03)" }
        ]
      },
      {
        title: "Páscoa Doce",
        period: "16–28/03",
        fields: [
          { label: "Objetivo e oferta", value: "Pizza doce de morango com chocolate como sobremesa da família (casa fechada na Sexta-feira Santa, 26/03)" },
          { label: "Canal / segmentação", value: "Meta + Instagram orgânico (16/03 e 27/03)" },
          { label: "Criativo", value: "Nova versão do vídeo da pizza doce, campeão de retorno em 2026" }
        ]
      },
      {
        title: "Desafio Marca Ela",
        period: "02–25/03 · ter a qui",
        fields: [
          { label: "Objetivo e oferta", value: "5 amigos no salão postam story marcando o Recanto e uma mulher que inspira (@mãe, @amiga, @vó, @irmã, @professora) para ganhar 1 rodízio grátis (sem somar com a soda)" },
          { label: "Canal / segmentação", value: "Instagram orgânico (12 posts no feed) + Stories diários" },
          { label: "Criativo", value: "Lançamento em 02/03, repost de quem marcou (18/03) e \"O grupo tentando marcar\" (11/03)" }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Quinta de Jogos no Mezanino & Desafio da Revanche",
    campaigns: [
      {
        title: "Quinta de Jogos no Mezanino",
        period: "01–30/04",
        fields: [
          {
            label: "Objetivo e oferta",
            value: "Puxar movimento às quintas no salão com rodízio, mesas de Uno e jogos de tabuleiro no mezanino e mural de fotos dos clientes"
          },
          { label: "Canal / segmentação", value: "Meta (2 km, público aberto local e famílias) + base WhatsApp + Instagram (12 posts no feed)" },
          { label: "Criativo", value: "Manual da Quinta de Jogos (03/04), Carrossel \"Quem perde escolhe o sabor\" (17/04) e \"GD desafia uma mesa\" (15/04)" }
        ]
      },
      {
        title: "Desafio da Revanche",
        period: "01–29/04 · às quintas",
        fields: [
          {
            label: "Objetivo e oferta",
            value: "Junta 5 amigos na Quinta de Jogos, joga uma partida e posta o placar marcando o Recanto para ganhar 1 rodízio de graça (quem perde escolhe o próximo sabor e combina a volta)"
          },
          { label: "Canal / segmentação", value: "Instagram orgânico + Stories de quinta + mural no mezanino" },
          { label: "Criativo", value: "Reels de estreia (01/04), \"Seu story vale no mural\" (13/04) e \"Revanche na mesa\" (22/04)" }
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
          { label: "Objetivo e oferta", value: "Jantar em família no salão com reserva de mesa pelo WhatsApp + broto doce para a mãe + Desafio Mãe na Mesa (família recria foto antiga com a mãe no Recanto)" },
          { label: "Canal / segmentação", value: "Meta + base + Instagram orgânico" },
          { label: "Criativo", value: "Mãe e família à mesa com reserva garantida + recriação de foto antiga marcando a casa" },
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
  subtitle: "Premissas operacionais e de social media mapeadas para sustentar a escala de Jan–Jun/2027.",
  clientSide: {
    title: "Lado Recanto",
    points: [
      "Pix do Meta pago toda terça, para a campanha não parar.",
      "Decisão do cardápio digital até 15/01, confirmação de preços 2027 e cupom BEMVINDO10.",
      "Agilidade nas gravações mensais e envio de vídeos no celular com roteiro pronto (ex.: vídeo do GD até 13/01).",
      "Aprovação prévia do calendário mensal, ofertas e desafios (Bloco até 15/01, Marca Ela até 12/02, Revanche até 12/03), sem somar benefícios.",
      "Equipe de salão e cozinha alinhada às ações de terça a quinta (Quinta de Jogos, Sabor do Mês e anotação semanal de quantos grupos fizeram o desafio).",
      "Envio dos números reais de faturamento do salão e delivery para o fechamento mensal."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "Renovar criativos todo mês para baixar a frequência dos anúncios, com captação de roteiro único para social e tráfego.",
      "Overview semanal de métricas (sexta) e fecha mês mensal.",
      "Otimizações e análises constantes das campanhas no Meta Ads e Google Ads, com publicação coordenada entre pago e orgânico.",
      "Direcionamento criativo das captações e copys das campanhas.",
      "Calendário orgânico com 3 posts/semana (47% carrossel), Reels abrindo com pessoa ou pergunta no 1º segundo e Stories todo dia de casa aberta."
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
  subtitle: "Entregas planejadas de performance e social media, responsáveis e prazos de janeiro a junho de 2027.",
  rows: [
    {
      month: "Janeiro",
      what: "Reabertura \"O Forno Voltou\" (05/01 junto com o social) + vídeo do GD (até 13/01) + Desafio do Story (12–28/01) + 13 posts no feed + nova captação no salão + escolha do cardápio digital",
      who: "Ricardo + Andreas + Izabella + V4",
      when: "05–31/01"
    },
    {
      month: "Fevereiro",
      what: "Carnaval em Casa (02–09/02) + Desafio do Bloco (02–25/02) + 1º Sabor do Mês (votação 05/02 e lançamento 13/02) + recuperação de carrinho + 12 posts no feed",
      who: "Ricardo + Andreas + V4",
      when: "02–28/02"
    },
    {
      month: "Março",
      what: "Mês Delas (soda italiana ter–qui) + Desafio Marca Ela (02–25/03, sem somar benefícios) + Páscoa Doce (casa fechada 26/03) + 12 posts no feed",
      who: "Ricardo + Andreas + V4",
      when: "02–31/03"
    },
    {
      month: "Abril",
      what: "Estreia da Quinta de Jogos no Mezanino + Desafio da Revanche (01–29/04, às quintas) + parceiros dos tablets + 12 posts no feed",
      who: "Ricardo + Andreas + V4",
      when: "01–30/04"
    },
    {
      month: "Maio",
      what: "Dia das Mães (reservas via WhatsApp + Desafio Mãe na Mesa) + 22 Anos de Recanto (semana de aniversário e festa em 21/05)",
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

export const socialMediaSectionData = {
  eyebrow: "09 · Social Media Orgânico — Retrospectiva 2026 & Plano Jan–Abr/2027",
  title: "Social Media Orgânico",
  subtitle:
    "Resultados de @recantodapizza__ (741 posts · 12,4 mil seguidores) em 20 semanas com a V4 (29/07 a 16/12/2026) e planejamento editorial de janeiro a abril de 2027.",
  overview: {
    featuredNumber: 290758,
    featuredLabel: "visualizações orgânicas em 20 semanas de V4",
    footnote:
      "Fonte: Meta Business Suite, Instagram, 29/07 a 16/12/2026. Só as visualizações vêm separadas entre orgânico e anúncio; interações, visitas e seguidores somam os dois.",
    kpis: [
      { label: "Interações com o conteúdo", value: "7,7 mil" },
      { label: "Visitas ao perfil", value: "20,2 mil" },
      { label: "Novos seguidores", value: "1,8 mil" },
      { label: "Posts próprios no feed", value: "50" }
    ],
    deliveries2026: [
      { number: "50", label: "posts próprios no feed" },
      { number: "5", label: "desafios criados: Verde, Silva, Rosa, Halloween e Story" },
      { number: "5", label: "calendários mensais, de agosto a dezembro" },
      { number: "2", label: "publis com influenciadoras da cidade (10.254 views e 107 comentários)" }
    ],
    businessImpact: {
      value: "R$ 600 mil",
      detail: "por mês é onde o faturamento bruto da casa está chegando. No começo do projeto, ficava entre R$ 450 mil e R$ 500 mil (reflexo do conjunto do trabalho)."
    }
  },
  first50Days: {
    title: "Nos primeiros 50 dias de V4, as interações mais que dobraram",
    note: "Só orgânico. Com V4: 29/07 a 16/09/2026 vs 50 dias anteriores. Nessa janela, visitas ao perfil (−13,7%) e novos seguidores (−12,7%) caíram.",
    metrics: [
      { label: "Interações", growth: "+120%", before: "1.589", after: "3.500", beforeShare: 45, afterShare: 100 },
      { label: "Alcance orgânico", growth: "+65%", before: "7.552", after: "12.475", beforeShare: 60, afterShare: 100 },
      { label: "Visualizações orgânicas", growth: "+48%", before: "88.009", after: "129.901", beforeShare: 68, afterShare: 100 }
    ]
  },
  fullProjectImpact: {
    title: "No projeto inteiro, o orgânico triplicou seu peso no perfil",
    shareBefore: 14,
    shareAfter: 44,
    shareLabel: "De cada 100 visualizações do perfil, quantas são orgânicas",
    footnote:
      "O orgânico cresceu com 79% menos visualizações de anúncio. Alcance e cliques caíram junto com a mídia e já reagiram: mais que dobraram em novembro.",
    deltas: [
      { label: "Interações", value: "+17,6%", positive: true },
      { label: "Visitas ao perfil", value: "+4,3%", positive: true },
      { label: "Visualizações orgânicas", value: "+4,2%", positive: true },
      { label: "Novos seguidores", value: "−7,1%", positive: false },
      { label: "Contas alcançadas", value: "−35,2%", positive: false },
      { label: "Cliques no link", value: "−65,3%", positive: false },
      { label: "Visualizações de anúncio", value: "−78,9%", positive: false }
    ],
    monthlyProgression: [
      {
        title: "Cliques no link da bio",
        highlight: "38×",
        detail: "mais cliques em novembro do que em agosto",
        steps: [
          { month: "ago", value: "34" },
          { month: "set", value: "270" },
          { month: "out", value: "629" },
          { month: "nov", value: "1,3 mil" }
        ]
      },
      {
        title: "Novos seguidores",
        highlight: "+55%",
        detail: "evolução mensal ago–nov",
        steps: [
          { month: "ago", value: "340" },
          { month: "set", value: "318" },
          { month: "out", value: "361" },
          { month: "nov", value: "527" }
        ]
      },
      {
        title: "Visitas ao perfil",
        highlight: "+37%",
        detail: "evolução mensal ago–nov",
        steps: [
          { month: "ago", value: "3,8 mil" },
          { month: "set", value: "3,5 mil" },
          { month: "out", value: "5,1 mil" },
          { month: "nov", value: "5,2 mil" }
        ]
      }
    ]
  },
  beforeAfter: [
    { before: "Muito close de pizza e dancinha", after: "Gente, história, humor e desafio" },
    { before: "Vídeo captado e pouco usado", after: "Captação com roteiro, usada no social e no tráfego" },
    { before: "Sem promoção de grupo no salão", after: "Um desafio por mês, de terça a quinta" },
    { before: "Dúvidas repetidas no direct", after: "Carrossel de respostas e automação em validação" }
  ],
  topPosts: {
    title: "Os 5 criativos mais vistos do ano",
    subtitle: "8 dos 50 posts fizeram 45% das visualizações: todos de desafio, gente ou preço.",
    items: [
      {
        rank: "#01",
        title: "Dia do Garçom",
        views: "13.973",
        subtitle: "Quem atende vira o rosto da marca",
        stats: "535 curtidas · 98 comentários · 92 compartilhamentos"
      },
      {
        rank: "#02",
        title: "Desafio Rosa*",
        views: "13.704",
        subtitle: "Causa, cor e turma no mesmo post (*também impulsionado)",
        stats: "82 curtidas · 8 comentários · 138 compartilhamentos"
      },
      {
        rank: "#03",
        title: "Desafio do Silva",
        views: "11.247",
        subtitle: "Todo grupo tem um Silva para marcar",
        stats: "79 curtidas · 17 comentários · 157 compartilhamentos"
      },
      {
        rank: "#04",
        title: "Desafio Verde, 2ª rodada",
        views: "10.115",
        subtitle: "Carrossel que explica a regra",
        stats: "92 curtidas · 16 comentários · 99 compartilhamentos"
      },
      {
        rank: "#05",
        title: "Desafio Verde",
        views: "9.790",
        subtitle: "Trend visual com oferta simples",
        stats: "108 curtidas · 10 comentários · 193 compartilhamentos"
      }
    ],
    storyHighlight:
      "Desafio do Story (nov): 5.869 visualizações e 86 compartilhamentos — foi o desafio com maior adesão real no salão porque pede só um celular, virando a base de 2027."
  },
  formatsAndEngagement: {
    formats: [
      {
        name: "Carrossel",
        posts: "7 posts",
        viewsPerPost: "4.388",
        engagement: "6,3%",
        mix2026: "14%",
        mix2027: "47%",
        note: "É onde a explicação e a história rendem."
      },
      {
        name: "Imagem",
        posts: "29 posts",
        viewsPerPost: "4.222",
        engagement: "4,2%",
        mix2026: "58%",
        mix2027: "29%",
        note: "Bom alcance com uma ideia só, lida na hora."
      },
      {
        name: "Reels",
        posts: "14 posts",
        viewsPerPost: "1.730",
        engagement: "3,6%",
        mix2026: "28%",
        mix2027: "24%",
        note: "Vai bem com gente: o do GD fez 3.282. Em 2027, abre com pessoa ou pergunta no 1º segundo."
      }
    ],
    sharesHighlight: {
      percent: "65%",
      title: "dos compartilhamentos vieram de 11 posts de desafio",
      detail: "810 de 1.247 compartilhamentos · Lançamentos: Verde (193), Silva (157), Rosa* (138), Verde 2ª (99), Story (86), Natal (29)."
    },
    commentsHighlight: {
      percent: "72%",
      title: "dos comentários vieram de 4 publicações com pessoas e história",
      detail: "169 de 236 comentários · Dia do Garçom (98, e 535 curtidas — quase 1 em cada 4 do período), Nossa história (35), Você conhece o GD? (19), Dia da Família (17)."
    }
  },
  learnings: {
    mantra: "O Recanto cresce quando o post vira assunto no grupo da turma: Desafio faz compartilhar · Gente faz comentar · Informação faz seguir.",
    repeat: [
      { title: "Desafio no mês", detail: "65% dos compartilhamentos do perfil." },
      { title: "Equipe e clientes na tela", detail: "72% dos comentários, em 4 posts." },
      { title: "Preço e regra bem claros", detail: "O post de preços trouxe 39 dos 121 seguidores vindos direto de posts." },
      { title: "Influenciadoras da cidade", detail: "2 publis somaram 10.254 visualizações e 107 comentários." }
    ],
    adjust: [
      { title: "Oferta sozinha no feed", detail: "O cupom de 10% fez 1.605 e 793 visualizações → Oferta entra dentro de uma história ou trend." },
      { title: "Reels sem gancho", detail: "1.730 visualizações por post, contra 4.222 da imagem → Pessoa ou pergunta no primeiro segundo." },
      { title: "Ritmo irregular", detail: "Tivemos 11 dias sem post em novembro → Três posts por semana, com o mês aprovado antes." },
      { title: "Média em queda", detail: "De 5,1 mil por post em agosto para 2,9 mil em novembro → Mais carrossel e mais gente do Recanto, todo mês." }
    ]
  },
  strategy2027: {
    pillarsTitle: "Cinco pilares para janeiro a abril (49 posts previstos no feed entre 01/01 e 29/04/2027)",
    pillars: [
      { name: "Desafio e turma", count: "13 posts", kpi: "Compartilhamentos e grupos no salão", desc: "Promoção do mês e motivos para vir de terça a quinta." },
      { name: "Sabor e datas", count: "12 posts", kpi: "Cliques no link da bio", desc: "Sabor do Mês, Carnaval, Páscoa e delivery, junto com o tráfego." },
      { name: "Gente do Recanto", count: "9 posts", kpi: "Comentários", desc: "GD, cozinha, famílias e a história desde 2005." },
      { name: "Serve para salvar", count: "7 posts", kpi: "Salvamentos e seguidores", desc: "Horário, preço, reserva e guias da cidade." },
      { name: "Humor e trend", count: "8 posts", kpi: "Alcance de quem não segue", desc: "Situações de grupo e de família que pedem marcação." }
    ],
    cadence: {
      title: "Três posts por semana no feed e stories todo dia de casa aberta",
      weekSchedule: "Seg: folga · Ter: Carrossel · Qui: Reels · Sáb: Imagem ou carrossel · Ter–Dom: Stories diários",
      storiesDetail: "Nos stories: enquete do Sabor do Mês, repost de quem marcou o Recanto no desafio, bastidor da cozinha e aviso de horário.",
      monthlyGoals: [
        { metric: "Visualizações orgânicas", avg2026: "62 mil", goal2027: "70 mil" },
        { metric: "Interações", avg2026: "1,6 mil", goal2027: "1,8 mil" },
        { metric: "Novos seguidores", avg2026: "380", goal2027: "420" },
        { metric: "Posts no feed", avg2026: "11", goal2027: "12" }
      ]
    }
  },
  editorialCalendar: [
    {
      month: "Janeiro",
      postsCount: "13 posts",
      theme: "Voltar com tudo e dar continuidade ao Desafio do Story",
      challengeTitle: "Desafio do Story (12 a 28/01, ter–qui)",
      challengeRule: "1) Junta 5 amigos no salão · 2) Cada um posta 1 story na mesa marcando @recantodapizza__ · 3) Mostrou ao garçom, 1 rodízio sai de graça.",
      paidSync: "O Forno Voltou (05 a 17/01)",
      posts: [
        "01/01 · Feliz Ano-Novo",
        "05/01 · Voltamos! (Reels)",
        "06/01 · Antes de vir em 2027, leia isto",
        "07/01 · Por que vir de terça a quinta",
        "08/01 · Pedra, papel… ou pizza?",
        "12/01 · Calendário da turma + Desafio",
        "14/01 · Guia da Festa da Uva",
        "17/01 · 5 motivos para NÃO comer pizza",
        "20/01 · Dia do Queijo: o que eu vejo",
        "21/01 · O que o GD mais ouve",
        "24/01 · Desliza para adicionar…",
        "27/01 · Não ignore os sinais (Última chamada)",
        "30/01 · Ranking dos desafios"
      ]
    },
    {
      month: "Fevereiro",
      postsCount: "12 posts",
      theme: "Bloco no salão, Carnaval no sofá e o primeiro Sabor do Mês",
      challengeTitle: "Desafio do Bloco (02 a 25/02, ter–qui)",
      challengeRule: "1) Junta 5 amigos e inventa o nome do bloco · 2) Cada um posta um story com o nome e marca o Recanto · 3) Mostrou ao garçom, 1 rodízio sai de graça (melhores nomes viram post).",
      paidSync: "Carnaval em Casa (02 a 09/02)",
      posts: [
        "02/02 · Desafio do Bloco: lançamento",
        "03/02 · Carnaval em Casa (Bloco do Sofá)",
        "05/02 · Vote no Sabor do Mês",
        "06/02 · Como funciona no Carnaval",
        "09/02 · Fantasia de quem fica em casa",
        "11/02 · GD e o pedido mais curioso",
        "13/02 · O Sabor do Mês chegou",
        "16/02 · Os melhores nomes de bloco",
        "18/02 · Quem faz a nossa massa",
        "20/02 · Tipos de amigo no rodízio",
        "23/02 · Última semana do Bloco",
        "25/02 · Guia do primeiro rodízio"
      ]
    },
    {
      month: "Março",
      postsCount: "12 posts",
      theme: "Mês Delas no salão e Páscoa Doce no fim do mês",
      challengeTitle: "Desafio Marca Ela (02 a 25/03, ter–qui)",
      challengeRule: "1) Junta 5 amigos no salão · 2) Cada um posta um story marcando o Recanto e uma mulher que inspira · 3) Mostrou ao garçom, 1 rodízio sai de graça.",
      paidSync: "Mês Delas (02 a 31/03) · Páscoa Doce (16 a 28/03) · Casa fechada Sexta-feira Santa (26/03)",
      posts: [
        "02/03 · Desafio Marca Ela: lançamento",
        "04/03 · As mulheres do Recanto",
        "06/03 · Soda por nossa conta (A mesa é delas)",
        "08/03 · Dia da Mulher",
        "11/03 · O grupo tentando marcar",
        "13/03 · Sabor de março",
        "16/03 · Páscoa Doce",
        "18/03 · Quem vocês marcaram",
        "20/03 · Famílias da casa",
        "23/03 · Horários da Páscoa",
        "27/03 · Páscoa Doce em casa",
        "30/03 · Vem aí: Quinta de Jogos"
      ]
    },
    {
      month: "Abril",
      postsCount: "12 posts",
      theme: "A quinta ganha motivo próprio para sair de casa",
      challengeTitle: "Desafio da Revanche (01 a 29/04, às quintas)",
      challengeRule: "1) Junta 5 amigos na Quinta de Jogos · 2) Joga uma partida e cada um posta o placar marcando o Recanto · 3) Mostrou ao garçom, 1 rodízio sai de graça (quem perde escolhe o próximo sabor).",
      paidSync: "Quinta de Jogos no Mezanino (01 a 30/04) · Na fila para maio: Desafio Mãe na Mesa",
      posts: [
        "01/04 · Desafio da Revanche: estreia",
        "03/04 · Manual da Quinta de Jogos",
        "06/04 · Sabor de abril",
        "08/04 · Que jogador você é?",
        "10/04 · O mural da galera",
        "13/04 · Seu story vale no mural",
        "15/04 · GD desafia uma mesa",
        "17/04 · Quem perde escolhe o sabor (Carrossel)",
        "20/04 · Véspera de feriado",
        "22/04 · Revanche na mesa",
        "24/04 · Do tempo dos 15 m²",
        "29/04 · Dia das Mães: como reservar"
      ]
    }
  ],
  checklist: [
    { when: "Até 20/12", who: "Ricardo", action: "Confirmar preços de 2027, cupom BEMVINDO10 e Desafio do Story de 12 a 28/01" },
    { when: "Até 20/12", who: "Andreas e Izabella", action: "Fechar a regra de O Forno Voltou e publicar junto com o pago" },
    { when: "Até 13/01", who: "Ricardo", action: "Enviar o vídeo do GD, gravado no celular com roteiro pronto" },
    { when: "Até 15/01", who: "Ricardo e Andreas", action: "Aprovar o Desafio do Bloco, os sabores da votação e a oferta de Carnaval" },
    { when: "Até 12/02", who: "Ricardo e Andreas", action: "Aprovar o Desafio Marca Ela e a soda italiana, sem somar os dois benefícios" },
    { when: "Até 12/03", who: "Ricardo e Andreas", action: "Aprovar o Desafio da Revanche e preparar jogos e mezanino" },
    { when: "Toda semana", who: "Equipe do salão", action: "Anotar quantos grupos fizeram o desafio" }
  ]
};

export const closingData = {
  headline: "Muito obrigado!",
  subheadline:
    "Nos vemos em 2027 com o forno aceso e a casa cheia de terça a domingo, rumo a R$ 80 mil/mês no cardápio digital e à casa sempre acima de R$ 600 mil/mês.",
  subtext:
    "Recanto da Pizza × V4 Company · Retrospectiva 2026 & Planejamento 2027 (jan–jun)."
};
