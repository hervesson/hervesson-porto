// Conteúdo das páginas de serviço (/servicos/<slug>). O layout é um só, em
// app/servicos/[slug]/page.tsx: página nova de serviço é só mais um item aqui.
//
// Regras de texto: sem travessão, sem jargão de guru, e caso de cliente mostra
// o ganho, nunca a falha dele (ver _memoria/preferencias.md).

export interface ServiceStep {
  title: string
  description: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServicePage {
  slug: string
  // Nome curto do serviço: breadcrumb, schema e links internos.
  name: string
  // H1 da página. Leva o serviço e a cidade, que é o que a pessoa digita.
  title: string
  // <title> e descrição pro Google. O layout acrescenta "· Hervesson Porto".
  metaTitle: string
  metaDescription: string
  // Quando o texto foi revisado pela última vez (sitemap).
  updatedAt: string
  intro: string
  // Animação ao lado do título. Só existe "chat" por enquanto.
  visual?: "chat"
  problem: { title: string; items: ServiceStep[] }
  stepsTitle: string
  steps: ServiceStep[]
  includedTitle: string
  included: ServiceStep[]
  extras?: { title: string; items: string[] }
  differential?: { eyebrow: string; title: string; paragraphs: string[] }
  case?: {
    client: string
    segment: string
    logo?: string
    title: string
    before: string
    after: string[]
    takeaway: string
  }
  // Preço de referência. Pra tirar o preço da página, é só apagar este bloco.
  price?: { from: number; summary: string; notes: string[] }
  faqs: ServiceFaq[]
}

export const servicePages: ServicePage[] = [
  {
    slug: "atendimento-ia-whatsapp",
    name: "Atendimento com IA no WhatsApp",
    title: "Atendimento com IA no WhatsApp para empresas de São Luís",
    metaTitle: "Atendimento com IA no WhatsApp em São Luís",
    metaDescription:
      "Atendente de IA que responde seus clientes no WhatsApp na hora, a qualquer hora, agenda e passa pra você quando precisa. Conexão oficial da Meta, no seu número atual.",
    updatedAt: "2026-12-03",
    intro:
      "Um atendente de IA que responde no WhatsApp da sua empresa na hora, inclusive à noite e no fim de semana. Ele tira as dúvidas que se repetem, qualifica quem chegou e agenda ou fecha o pedido. Quando a conversa pede uma pessoa, passa pra você.",
    visual: "chat",
    problem: {
      title: "Cliente que espera responde pro concorrente",
      items: [
        {
          title: "A mensagem chega quando você não pode responder",
          description:
            "À noite, no domingo, no meio de um atendimento. Quem pesquisa costuma chamar mais de uma empresa, e a primeira que responde sai na frente.",
        },
        {
          title: "As mesmas perguntas, o dia inteiro",
          description:
            "Preço, horário, endereço, se tem vaga amanhã. São perguntas com resposta pronta, mas que tomam o tempo de quem deveria estar atendendo ou vendendo.",
        },
        {
          title: "No pico, atender e registrar ao mesmo tempo trava",
          description:
            "Quando o movimento aperta, alguém precisa responder, anotar o pedido e organizar a agenda de uma vez. É aí que a conversa fica sem resposta.",
        },
      ],
    },
    stepsTitle: "Do diagnóstico ao atendente no ar",
    steps: [
      {
        title: "Diagnóstico gratuito",
        description:
          "Eu olho como o seu WhatsApp funciona hoje: o que mais perguntam, onde a conversa para e o que dá pra resolver sem você. Sem orçamento no escuro.",
      },
      {
        title: "Configuração com as suas informações",
        description:
          "O atendente aprende os seus serviços, preços, horários e regras, e fala no tom da sua marca. Nada de resposta genérica de robô.",
      },
      {
        title: "Teste antes do cliente real",
        description:
          "A gente conversa com ele como se fosse cliente, ajusta o que soar errado e só então liga no seu número.",
      },
      {
        title: "No ar, com acompanhamento",
        description:
          "Você acompanha as conversas e assume quando quiser. Eu sigo olhando o que ele respondeu e ajusto onde dá pra melhorar.",
      },
    ],
    includedTitle: "O que o atendente faz por você",
    included: [
      {
        title: "Resposta na hora, 24 horas",
        description: "Inclusive fora do expediente, no fim de semana e no feriado.",
      },
      {
        title: "No seu número atual",
        description:
          "Conexão oficial da Meta, sem trocar de número e sem perder o aplicativo no celular.",
      },
      {
        title: "Responde com o que você aprovou",
        description:
          "Preço, serviço e condição vêm das suas informações. O que ele não sabe, ele não inventa.",
      },
      {
        title: "Qualifica antes de chegar em você",
        description:
          "Entende o que a pessoa procura e entrega a conversa já com o essencial levantado.",
      },
      {
        title: "Você assume quando quiser",
        description:
          "Quando o cliente pede uma pessoa, ou a regra manda, a conversa passa pra você.",
      },
      {
        title: "Tom da sua marca",
        description:
          "Formal, descontraído, com ou sem emoji. Ele fala do jeito que a sua empresa fala.",
      },
    ],
    extras: {
      title: "E pode ir além, conforme o seu negócio",
      items: [
        "Marcar horário direto na agenda",
        "Montar o pedido com botões, dentro do próprio WhatsApp",
        "Enviar cobrança por Pix ou link de cartão",
        "Lembrete de retorno e mensagem de aniversário",
        "Avisar o cliente de cada etapa do pedido",
      ],
    },
    differential: {
      eyebrow: "Conexão oficial",
      title: "Sem risco de ter o número bloqueado",
      paragraphs: [
        "Muita ferramenta barata liga o WhatsApp por um caminho não oficial, que imita o WhatsApp Web. Funciona até o dia em que o número é bloqueado, e junto com ele vai o principal canal de venda da empresa.",
        "Eu trabalho só com a API oficial do WhatsApp. A Trinc Tecnologies é empresa verificada na Meta e foi aprovada como Tech Provider, o cadastro que permite conectar o WhatsApp de clientes. É isso que deixa ligar o atendente no número que você já divulga, mantendo o aplicativo no seu celular.",
      ],
    },
    case: {
      client: "Arena Power Mix",
      segment: "Açaiteria",
      logo: "/img/clientes/acai-power-mix.jpeg",
      title: "O pedido inteiro dentro do WhatsApp",
      before:
        "Os pedidos da Arena Power Mix chegavam pelo WhatsApp e eram montados à mão, na conversa. Funcionava, até o movimento crescer.",
      after: [
        "O cliente monta o copo clicando nas opções, dentro do próprio WhatsApp, escolhe entrega ou retirada e paga por Pix, cartão ou dinheiro na entrega.",
        "O pedido cai direto na cozinha. Quando o preparo começa e quando fica pronto, o cliente é avisado na hora.",
        "Item que acaba some do cardápio no mesmo instante, e a loja abre e fecha sozinha no horário configurado.",
        "O painel mostra faturamento por dia, clientes que voltaram e o horário em que o movimento aperta.",
      ],
      takeaway:
        "O trabalho manual saiu do meio do caminho, e a informação que antes se perdia passou a ficar registrada sozinha.",
    },
    price: {
      from: 1775,
      summary:
        "O valor final depende do que o atendente vai fazer: só responder e qualificar, marcar horário, ou fechar pedido com pagamento.",
      notes: [
        "Entrada de 30% e o restante parcelado",
        "Valor fechado na proposta, antes de começar",
        "Custos de uso (IA, WhatsApp e hospedagem) pagos direto aos fornecedores, na conta da sua empresa",
      ],
    },
    faqs: [
      {
        question: "A IA pode responder errado pro meu cliente?",
        answer:
          "Ela responde a partir das informações que você aprovou: serviços, preços, horários e regras. Quando não sabe a resposta, ou quando o assunto pede uma pessoa, ela passa a conversa pra você em vez de inventar.",
      },
      {
        question: "Preciso trocar de número de WhatsApp?",
        answer:
          "Não. O atendente é ligado no número que você já usa, e você continua com o WhatsApp Business no celular. A única condição da Meta é abrir o aplicativo pelo menos uma vez a cada 14 dias.",
      },
      {
        question: "Consigo assumir uma conversa no meio?",
        answer:
          "Sim. Você responde pelo próprio celular e a IA sai da frente naquela conversa. Também dá pra combinar regras pra ela passar a conversa sozinha, como em pedido de desconto ou reclamação.",
      },
      {
        question: "Quanto custa por mês pra manter?",
        answer:
          "Além da implantação, existem os custos de uso: a IA cobra pelo volume de conversa, e a Meta cobra pelas mensagens que a empresa inicia, como lembrete e campanha. Responder quem chamou primeiro não tem custo de mensagem. Esses valores são pagos direto aos fornecedores, e eu te passo a estimativa pro seu volume antes de começar.",
      },
      {
        question: "Em quanto tempo fica pronto?",
        answer:
          "Um atendente costuma ficar pronto em até 20 dias corridos, contados da entrada e do envio dos acessos e informações. Quando entra agenda ou sistema junto, o prazo é maior e vai escrito na proposta.",
      },
      {
        question: "Funciona pro meu tipo de negócio?",
        answer:
          "Funciona melhor onde o cliente chega pelo WhatsApp e as perguntas se repetem: clínica, estética, salão, barbearia, delivery, loja e prestador de serviço. O diagnóstico gratuito serve justamente pra ver se faz sentido no seu caso antes de qualquer orçamento.",
      },
      {
        question: "Vocês atendem fora de São Luís?",
        answer:
          "Sim. A Trinc Tecnologies fica em São Luís e a maior parte dos clientes é daqui, mas a implantação é feita a distância e atende empresas de qualquer cidade.",
      },
    ],
  },
]

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug)
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
}
