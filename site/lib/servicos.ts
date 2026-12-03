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
  // Animação ao lado do título: a conversa no WhatsApp ou o cadastro no CRM.
  visual?: "chat" | "crm" | "process"
  problem: { title: string; items: ServiceStep[] }
  stepsTitle: string
  steps: ServiceStep[]
  includedTitle: string
  included: ServiceStep[]
  extras?: { title: string; items: string[] }
  differential?: {
    eyebrow: string
    title: string
    paragraphs: string[]
    icon: "shield" | "wrench" | "target"
  }
  case?: {
    client: string
    segment: string
    // Tamanho real do arquivo, pra a logo aparecer sem corte, seja quadrada ou larga.
    logo?: { src: string; width: number; height: number }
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
      icon: "shield",
      paragraphs: [
        "Muita ferramenta barata liga o WhatsApp por um caminho não oficial, que imita o WhatsApp Web. Funciona até o dia em que o número é bloqueado, e junto com ele vai o principal canal de venda da empresa.",
        "Eu trabalho só com a API oficial do WhatsApp. A Trinc Tecnologies é empresa verificada na Meta e foi aprovada como Tech Provider, o cadastro que permite conectar o WhatsApp de clientes. É isso que deixa ligar o atendente no número que você já divulga, mantendo o aplicativo no seu celular.",
      ],
    },
    case: {
      client: "Arena Power Mix",
      segment: "Açaiteria",
      logo: { src: "/img/clientes/acai-power-mix.jpeg", width: 1254, height: 1254 },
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
  {
    slug: "sistema-de-gestao-sob-medida",
    name: "Sistema de gestão sob medida",
    title: "Sistema de gestão sob medida para empresas de São Luís",
    metaTitle: "Sistema de gestão sob medida em São Luís",
    metaDescription:
      "Clientes, agenda, ordem de serviço, financeiro e estoque num lugar só, feito do jeito que a sua empresa trabalha. No computador e no celular.",
    updatedAt: "2026-12-03",
    intro:
      "Clientes, agenda, ordem de serviço, financeiro e estoque num lugar só, feito do jeito que a sua empresa trabalha. A informação para de se espalhar entre planilha, caderno e WhatsApp, e o que depende de alguém lembrar passa a acontecer sozinho.",
    visual: "crm",
    problem: {
      title: "Quando a empresa cresce, a planilha não acompanha",
      items: [
        {
          title: "A informação mora em cinco lugares",
          description:
            "Planilha, caderno, conversa de WhatsApp e a cabeça de quem atende. Pra responder uma pergunta simples, alguém precisa parar e procurar.",
        },
        {
          title: "O que depende de lembrar fica pra trás",
          description:
            "Retorno, renovação, cobrança, garantia vencendo. Quando ninguém lembra, não acontece, e é receita que a empresa já tinha conquistado.",
        },
        {
          title: "Sistema pronto que não encaixa",
          description:
            "Você paga por usuário, usa uma parte, e o resto da operação continua na planilha porque o sistema não faz do jeito que a sua empresa faz.",
        },
      ],
    },
    stepsTitle: "Do diagnóstico ao sistema em uso",
    steps: [
      {
        title: "Diagnóstico gratuito",
        description:
          "Eu entendo a operação de ponta a ponta: por onde o cliente entra, o que a equipe faz e o que dá mais resultado resolver primeiro.",
      },
      {
        title: "Escopo por etapas",
        description:
          "A primeira versão resolve o que mais pesa hoje. O resto entra em etapas, com a lista escrita e combinada antes de começar.",
      },
      {
        title: "Construção com você acompanhando",
        description:
          "Você vê o sistema tomar forma e testa com a equipe de verdade, no celular de quem vai usar, antes de virar rotina.",
      },
      {
        title: "Em uso, e ajustado com o uso",
        description:
          "A base que você já tem entra no sistema, a equipe é treinada, e eu ajusto o que o uso real mostrar.",
      },
    ],
    includedTitle: "O que costuma entrar no sistema",
    included: [
      {
        title: "Clientes com histórico",
        description:
          "Cadastro, contatos e tudo o que já foi feito pra cada cliente, num lugar só.",
      },
      {
        title: "Agenda e ordem de serviço",
        description:
          "Os serviços do dia com a equipe escalada, e cada visita registrada do começo ao fim.",
      },
      {
        title: "Financeiro",
        description:
          "O que entra, o que sai e o que vence, com a cobrança ligada ao serviço que foi feito.",
      },
      {
        title: "Estoque",
        description:
          "Os produtos com a quantidade de cada um, baixa conforme o uso e aviso antes de acabar.",
      },
      {
        title: "Lembretes automáticos",
        description:
          "Retorno, vencimento e cobrança avisados no WhatsApp, sem ninguém precisar lembrar.",
      },
      {
        title: "Cada um vê o que pode",
        description:
          "Cada pessoa entra com o próprio acesso, e o financeiro pode ficar só com você.",
      },
    ],
    extras: {
      title: "E pode ter também, conforme a sua operação",
      items: [
        "Atendente de IA no WhatsApp ligado ao sistema",
        "Assinatura do cliente no celular",
        "Certificado, contrato e ordem de serviço gerados pelo sistema",
        "Contratos com visitas que se repetem",
        "Painel com os números do mês",
      ],
    },
    differential: {
      eyebrow: "Sob medida",
      title: "O sistema se adapta à empresa, e não o contrário",
      icon: "wrench",
      paragraphs: [
        "Sistema pronto é feito pra média de muitas empresas. Quando o seu processo foge da média, a equipe volta pra planilha e o sistema vira só mais uma mensalidade.",
        "Aqui ele nasce do jeito que a sua empresa já trabalha, com as regras que são suas: preço, comissão, prazo, garantia. E quando a regra muda, você fala direto com quem construiu o sistema.",
      ],
    },
    case: {
      client: "Blitz Saúde Ambiental",
      segment: "Dedetização e limpeza de reservatórios",
      logo: {
        src: "/img/clientes/blitz-saude-ambiental.jpg",
        width: 1280,
        height: 415,
      },
      title: "Da ordem de serviço ao certificado, num lugar só",
      before:
        "A Blitz faz dedetização, desratização e limpeza de caixa d'água em São José de Ribamar e na grande São Luís. Com clientes de várias unidades e serviço que volta a cada três ou seis meses, a operação pedia mais do que conversa e planilha.",
      after: [
        "Cada visita vira uma ordem de serviço numerada, com a equipe escalada na agenda e a assinatura do cliente colhida no celular, na hora.",
        "Ao concluir, o sistema emite o certificado do serviço com os produtos usados, e o estoque baixa sozinho.",
        "Quando a garantia está perto de vencer, o sistema avisa a equipe e manda o lembrete pro cliente no WhatsApp.",
        "Um contrato com visitas que se repetem já coloca as datas na agenda, e cada cobrança fica ligada ao serviço que foi feito.",
      ],
      takeaway:
        "O serviço que volta a cada três ou seis meses deixou de depender de alguém lembrar.",
    },
    price: {
      from: 3000,
      summary:
        "O valor depende de quantas partes o sistema tem e de quanto da operação ele cobre. A primeira versão resolve o que mais pesa, e o resto entra em etapas.",
      notes: [
        "Entrada de 30% e o restante parcelado",
        "Valor fechado na proposta, com a lista do que entra escrita antes de começar",
        "Sem licença por usuário: a hospedagem é paga direto ao fornecedor, na conta da sua empresa",
      ],
    },
    faqs: [
      {
        question: "Por que não usar um sistema pronto?",
        answer:
          "Sistema pronto vale quando o seu processo é igual ao da maioria. Quando não é, você paga por usuário, usa uma parte e o resto continua na planilha. Sob medida faz sentido quando a operação tem regras próprias, como comissão, garantia, contrato com várias unidades ou serviço que se repete. O diagnóstico gratuito serve pra dizer qual dos dois é o seu caso.",
      },
      {
        question: "Em quanto tempo fica pronto?",
        answer:
          "A primeira versão costuma ficar pronta entre 30 e 45 dias, contados da entrada e do envio das informações. O que não cabe nela entra em etapas, na ordem combinada por escrito antes de começar.",
      },
      {
        question: "Tem mensalidade?",
        answer:
          "Não há licença por usuário. Existe o custo de hospedagem do sistema e, quando ele manda mensagem no WhatsApp ou usa IA, o custo desses serviços. Tudo é pago direto aos fornecedores, na conta da sua empresa, e eu passo a estimativa antes de começar.",
      },
      {
        question: "Funciona no celular?",
        answer:
          "Sim. O sistema abre no navegador, no computador e no celular, sem instalar nada. É assim que a equipe em campo registra o serviço e colhe a assinatura do cliente.",
      },
      {
        question: "Dá pra trazer o que eu já tenho em planilha?",
        answer:
          "Sim. A base que você tem hoje em planilha entra no sistema na implantação, e ninguém começa do zero. Se estiver em caderno, a gente combina a melhor forma de passar.",
      },
      {
        question: "Posso mudar o sistema depois?",
        answer:
          "Pode. Regra de negócio muda, e o sistema precisa acompanhar. Ajuste e parte nova entram como uma etapa, com escopo e valor próprios, e você fala direto com quem construiu.",
      },
      {
        question: "Vocês atendem fora de São Luís?",
        answer:
          "Sim. A Trinc Tecnologies fica em São Luís e a maior parte dos clientes é daqui, mas o trabalho é feito a distância e atende empresas de qualquer cidade.",
      },
    ],
  },
  {
    slug: "automacao-de-processos",
    name: "Automação de processos",
    title: "Automação de processos para empresas de São Luís",
    metaTitle: "Automação de processos em São Luís",
    metaDescription:
      "A tarefa que alguém repete todo dia vira rotina que roda sozinha: conferência, aviso, lembrete e relatório. Com IA só onde ela ajuda de verdade.",
    updatedAt: "2026-12-03",
    intro:
      "Toda empresa tem tarefas que alguém repete todo dia: conferir, copiar de um lugar pro outro, avisar, lembrar, montar relatório. Eu transformo essas tarefas em rotina que roda sozinha, e a sua equipe fica com o trabalho que precisa de gente.",
    visual: "process",
    problem: {
      title: "O que depende de alguém lembrar, um dia fica pra trás",
      items: [
        {
          title: "Tarefa repetida que ninguém vê",
          description:
            "Copiar dado de um sistema pro outro, conferir planilha, mandar o mesmo aviso. São horas de trabalho toda semana, e elas não aparecem em lugar nenhum.",
        },
        {
          title: "A operação depende de uma pessoa",
          description:
            "Quando quem sabe fazer falta, a tarefa para. O processo mora na cabeça de alguém, e não na empresa.",
        },
        {
          title: "O volume cresce, a equipe não",
          description:
            "Mais cliente, mais pedido, mais documento. Fazer na mão funciona até o dia em que o volume passa do que dá pra conferir.",
        },
      ],
    },
    stepsTitle: "Da tarefa manual à rotina automática",
    steps: [
      {
        title: "Diagnóstico gratuito",
        description:
          "Eu mapeio as tarefas que se repetem, quanto tempo cada uma come e qual dá mais retorno automatizar primeiro.",
      },
      {
        title: "Desenho da rotina",
        description:
          "Defino o que dispara a automação, de onde vem a informação, o que ela faz e quem é avisado quando algo foge do normal.",
      },
      {
        title: "Teste com dado real",
        description:
          "A rotina roda com a informação de verdade da sua empresa e é conferida com você antes de assumir a tarefa.",
      },
      {
        title: "No ar, com acompanhamento",
        description:
          "O resultado passa a chegar pronto. Eu acompanho os primeiros ciclos e ajusto o que o uso real mostrar.",
      },
    ],
    includedTitle: "O que dá pra automatizar",
    included: [
      {
        title: "Leitura de fontes externas",
        description:
          "Diário oficial, site, e-mail ou planilha lidos sozinhos, todo dia, separando o que interessa.",
      },
      {
        title: "Avisos e lembretes",
        description:
          "Prazo, vencimento, retorno e cobrança avisados no WhatsApp, no e-mail ou no celular, na hora certa.",
      },
      {
        title: "Integração entre sistemas",
        description:
          "A informação que entra num lugar aparece no outro, sem ninguém copiar e colar.",
      },
      {
        title: "Relatórios prontos",
        description:
          "O número do dia, da semana ou do mês chega montado, sem planilha.",
      },
      {
        title: "Documentos gerados",
        description:
          "Contrato, certificado, ordem de serviço e proposta saindo já preenchidos.",
      },
      {
        title: "IA onde ela ajuda",
        description:
          "Ler, separar e resumir texto, como uma publicação ou uma mensagem de cliente. A decisão final continua com você.",
      },
    ],
    extras: {
      title: "Funciona com o que você já usa",
      items: [
        "WhatsApp",
        "E-mail",
        "Planilha",
        "Diário oficial",
        "O sistema que você já tem, quando ele permite integração",
      ],
    },
    differential: {
      eyebrow: "Automação com critério",
      title: "Automatizar o que dá retorno, e não tudo",
      icon: "target",
      paragraphs: [
        "Nem toda tarefa vale ser automatizada. Algumas acontecem pouco, outras mudam toda semana, e automatizar isso custa mais do que economiza.",
        "Por isso o diagnóstico começa pela conta: quanto tempo a tarefa come, quanto custa errar nela e quanto custa automatizar. A primeira é a que mais devolve, e IA entra só onde reduz trabalho de verdade.",
      ],
    },
    case: {
      client: "Dr. Porto Advogado",
      segment: "Escritório de advocacia",
      logo: {
        src: "/img/clientes/porto-advocacia.png",
        width: 1024,
        height: 1536,
      },
      title: "O Diário de Justiça lido sozinho, todo dia",
      before:
        "Todo dia sai o Diário de Justiça, e é nele que aparecem as intimações com prazo. Conferir isso à mão toma o tempo de quem deveria estar advogando, e quanto mais processo, maior o volume.",
      after: [
        "O sistema busca as publicações no Diário de Justiça Eletrônico Nacional pelo número da OAB, sem ninguém abrir o diário.",
        "Cada intimação entra ligada ao processo certo, e o processo que ainda não estava cadastrado entra sozinho.",
        "O sistema sugere o prazo de cada intimação, e a data final só vale depois que alguém do escritório confirma.",
        "Quando um prazo está perto de vencer, o aviso chega no celular.",
        "Nos primeiros meses foram 39 processos e 91 intimações registrados, sem ninguém digitar.",
      ],
      takeaway:
        "O prazo deixou de depender de alguém abrir o Diário página por página, e a decisão continua com o advogado.",
    },
    faqs: [
      {
        question: "Que tipo de tarefa dá pra automatizar?",
        answer:
          "Toda tarefa que se repete, segue uma regra e usa informação que está em algum lugar: um diário oficial, uma planilha, um sistema, um e-mail. Conferir, copiar, avisar, cobrar e montar relatório são os casos mais comuns.",
      },
      {
        question: "Preciso trocar os sistemas que já uso?",
        answer:
          "Na maioria das vezes, não. A automação trabalha com o que você já tem, desde que dê pra ler a informação de lá. Quando não dá, o diagnóstico mostra a alternativa.",
      },
      {
        question: "E se a automação errar?",
        answer:
          "Ela é testada com dado real antes de assumir a tarefa, e o que foge do normal gera aviso pra uma pessoa olhar. Decisão importante, como a data de um prazo, continua com você.",
      },
      {
        question: "Quanto custa?",
        answer:
          "Depende de quantas tarefas e quantos sistemas entram. O valor sai fechado na proposta, depois do diagnóstico gratuito, que já mostra quanto tempo a tarefa come hoje pra você comparar.",
      },
      {
        question: "Tem custo mensal?",
        answer:
          "Existe o custo de hospedagem e, quando a rotina manda mensagem no WhatsApp ou usa IA, o custo desses serviços. Tudo é pago direto aos fornecedores, na conta da sua empresa, e eu passo a estimativa antes de começar.",
      },
      {
        question: "Isso serve só pra escritório de advocacia?",
        answer:
          "Não. O escritório é um exemplo, mas a lógica vale pra qualquer negócio que depende de alguém lembrar de fazer algo todo dia: clínica com retorno, empresa com contrato que vence, loja com estoque, prestador com garantia.",
      },
      {
        question: "Vocês atendem fora de São Luís?",
        answer:
          "Sim. A Trinc Tecnologies fica em São Luís e a maior parte dos clientes é daqui, mas o trabalho é feito a distância e atende empresas de qualquer cidade.",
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
