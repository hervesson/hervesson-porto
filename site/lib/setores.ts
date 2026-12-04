import { getServicePage, type ServicePage } from "./servicos"

// Páginas por setor (/setores/<slug>): a mesma solução contada na língua de
// quem busca por ela ("sistema para escritório de advocacia"). Só entra setor
// com caso real, e o caso vem da página de serviço, pra existir uma versão só.

export interface SectorPage extends ServicePage {
  // Nome curto do setor: menu, caminho no topo e imagem de compartilhamento.
  sector: string
  // Pra quem é, nos dados estruturados (audience).
  audience: string
}

export const sectorPages: SectorPage[] = [
  {
    slug: "advocacia",
    sector: "Advocacia",
    audience: "Escritórios de advocacia e advogados autônomos",
    name: "Sistema para escritório de advocacia",
    title: "Sistema para escritório de advocacia: intimação e prazo sem abrir o Diário",
    metaTitle: "Sistema para escritório de advocacia em São Luís",
    metaDescription:
      "Intimações buscadas pela OAB no Diário de Justiça, prazo sugerido e confirmado pelo advogado, aviso no celular e acesso por papel. Caso real em São Luís.",
    updatedAt: "2026-12-04",
    intro:
      "O sistema busca as suas intimações no Diário de Justiça todo dia, pelo número da OAB, monta o processo, sugere o prazo e avisa no celular. Quem confirma a data é o advogado. É o sistema que eu construí pro escritório do Dr. Porto Advogado, em São Luís.",
    visual: "legal",
    problem: {
      title: "Um dia sem olhar o Diário, e o prazo corre do mesmo jeito",
      items: [
        {
          title: "Conferência que não pode falhar",
          description:
            "As publicações saem todo dia, e conferir uma por uma toma o tempo de quem deveria estar advogando. O prazo começa a correr mesmo no dia em que ninguém olhou.",
        },
        {
          title: "Prazo anotado em mais de um lugar",
          description:
            "Agenda, planilha, caderno e mensagem no celular. Quando cada lugar tem uma versão, ninguém sabe qual é a certa até o dia em que ela importa.",
        },
        {
          title: "O escritório cresce, o controle não",
          description:
            "Associado, estagiário e secretária precisam ver o que é deles, e o titular precisa ver tudo. Na planilha, ou todo mundo vê tudo, ou ninguém vê nada.",
        },
      ],
    },
    stepsTitle: "Da OAB cadastrada ao prazo no celular",
    steps: [
      {
        title: "Diagnóstico gratuito",
        description:
          "Eu entendo como o escritório recebe as intimações hoje, quantos processos tem, quem cuida de cada um e onde o prazo é anotado.",
      },
      {
        title: "Cadastro das OABs",
        description:
          "Com o número de OAB de cada advogado, o sistema busca as publicações no Diário e monta a lista de processos a partir delas, sem digitação.",
      },
      {
        title: "Regras do escritório",
        description:
          "Defino com você que intimação vira tarefa, quem é avisado e quem vê o quê. Cada regra é testada contra as publicações reais antes de ser ligada.",
      },
      {
        title: "No ar, no celular",
        description:
          "O sistema passa a rodar todo dia e o aplicativo vai pra tela do celular. Eu acompanho as primeiras semanas e ajusto o que o uso mostrar.",
      },
    ],
    includedTitle: "O que o sistema faz pelo escritório",
    included: [
      {
        title: "Intimações pela OAB",
        description:
          "Busca diária no Diário de Justiça Eletrônico Nacional, a fonte oficial das publicações, pelo número da OAB.",
      },
      {
        title: "Processo montado sozinho",
        description:
          "A intimação entra ligada ao processo, e as partes e os dados do processo vêm das fontes públicas do Judiciário.",
      },
      {
        title: "Prazo sugerido",
        description:
          "O sistema lê a intimação e sugere o prazo. A data final só vale depois que alguém do escritório confirma.",
      },
      {
        title: "Audiência na agenda",
        description: "Quando a intimação marca audiência, ela vai direto pra agenda do escritório.",
      },
      {
        title: "Tarefa pro responsável",
        description:
          "Regras do escritório transformam a intimação em tarefa, já ligada ao processo e a quem cuida do caso.",
      },
      {
        title: "Aviso no celular",
        description:
          "O aplicativo fica na tela do celular e avisa quando um prazo ou um compromisso está chegando.",
      },
    ],
    extras: {
      title: "Também dá pra incluir",
      items: [
        "Acesso por papel: titular, associado, estagiário e secretária",
        "Login com senha e código no celular",
        "Registro de quem alterou o quê",
        "Financeiro e honorários",
        "Documentos do processo",
        "Perguntas em português, como \"quais audiências tenho este mês?\"",
      ],
    },
    differential: {
      eyebrow: "Prazo com critério",
      title: "O sistema sugere o prazo, o advogado decide",
      icon: "shield",
      paragraphs: [
        "Contar prazo depende de leitura: o tipo de ato, os dias úteis, o feriado local, a suspensão do tribunal. Um sistema que preenche a data sozinho entrega pra máquina justamente a decisão que mais custa errar.",
        "Por isso a divisão é clara. O sistema faz o trabalho pesado, que é achar a publicação, ligar ao processo, ler e sugerir. A data final só entra depois que alguém do escritório confirma, e fica registrado quem confirmou.",
      ],
    },
    case: getServicePage("automacao-de-processos")?.case,
    faqs: [
      {
        question: "De onde vêm as intimações?",
        answer:
          "Do Diário de Justiça Eletrônico Nacional, o DJEN, onde os tribunais publicam as comunicações dos processos. O sistema consulta todo dia pelo número da OAB, direto na fonte oficial, sem empresa intermediária revendendo o andamento.",
      },
      {
        question: "O sistema calcula o prazo sozinho?",
        answer:
          "Ele lê a intimação e sugere o prazo, mas a data final só vale depois que alguém do escritório confirma. É de propósito: a contagem depende de interpretação, e quem responde pelo prazo é o advogado.",
      },
      {
        question: "Funciona com OAB de qualquer estado?",
        answer:
          "A busca é pelo número e pelo estado da OAB, no Diário nacional, então não depende de onde o escritório fica. No diagnóstico eu confiro se os tribunais onde você atua já publicam por lá.",
      },
      {
        question: "Serve pra advogado autônomo?",
        answer:
          "Serve. Começa com uma OAB e cresce com o escritório: associado, estagiário e secretária entram depois, cada um com acesso próprio.",
      },
      {
        question: "Quem vê os dados dos meus clientes?",
        answer:
          "Só quem tem permissão. O titular vê tudo, associado e estagiário veem os casos atribuídos a eles e a secretária não vê o financeiro. O login pede senha e um código do celular, e os dados ficam num banco só do escritório, separado de qualquer outro cliente.",
      },
      {
        question: "Funciona no celular?",
        answer:
          "Funciona. O sistema instala na tela do celular como um aplicativo e manda aviso de prazo e de compromisso.",
      },
      {
        question: "Por que não usar um software jurídico pronto?",
        answer:
          "Às vezes é o melhor caminho, e se for o seu caso eu digo no diagnóstico. O sistema pronto é igual pra todo escritório e cobra mensalidade. O sob medida segue a sua rotina: que intimação vira tarefa, quem é avisado, quem vê o quê e o que mais o escritório precisar.",
      },
      {
        question: "Quanto custa?",
        answer:
          "Depende do tamanho do escritório e do que entra além do prazo, como financeiro e documentos. O valor sai fechado na proposta, depois do diagnóstico gratuito. Hospedagem e IA têm custo mensal, pago direto aos fornecedores, e eu passo a estimativa antes de começar.",
      },
    ],
  },
]

export function getSectorPage(slug: string) {
  return sectorPages.find((page) => page.slug === slug)
}
