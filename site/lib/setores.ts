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
  {
    slug: "dedetizacao",
    sector: "Dedetização",
    audience: "Empresas de dedetização, controle de pragas e limpeza de caixa d'água",
    name: "Sistema para dedetizadora",
    title: "Sistema para dedetizadora: da ordem de serviço ao certificado e ao retorno",
    metaTitle: "Sistema para dedetizadora em São Luís",
    metaDescription:
      "Ordem de serviço no celular com assinatura do cliente, certificado da RDC 622 da Anvisa, estoque que baixa sozinho, garantia e contratos na agenda.",
    updatedAt: "2026-12-04",
    intro:
      "Ordem de serviço no celular, certificado da RDC 622 gerado na conclusão, estoque que baixa sozinho e a garantia de cada serviço à vista pra virar retorno. É o sistema que eu construí pra Blitz Saúde Ambiental, de São José de Ribamar.",
    visual: "pest",
    problem: {
      title: "O serviço volta a cada três ou seis meses, e alguém precisa lembrar",
      items: [
        {
          title: "Retorno que ninguém avisa",
          description:
            "A garantia vence, o cliente não lembra e a equipe não tem como saber de cabeça. É serviço já vendido uma vez que deixa de voltar.",
        },
        {
          title: "Certificado montado na mão",
          description:
            "A norma da Anvisa pede pragas alvo, produtos com registro, prazo de garantia e responsável técnico. Montar isso a cada serviço toma tempo e abre espaço pra faltar um item.",
        },
        {
          title: "Programação de cabeça",
          description:
            "A equipe do dia seguinte montada no telefone, o produto usado anotado no papel e o estoque conferido só quando acaba.",
        },
      ],
    },
    stepsTitle: "Da primeira visita ao retorno na agenda",
    steps: [
      {
        title: "Diagnóstico gratuito",
        description:
          "Eu acompanho como a empresa recebe o pedido, monta a equipe, executa, emite o certificado e cobra, e onde a informação se perde.",
      },
      {
        title: "Cadastros da operação",
        description:
          "Serviços, pragas, produtos com registro na Anvisa, responsável técnico e prazos de garantia, que é o que o certificado exige.",
      },
      {
        title: "Equipe no celular",
        description:
          "O técnico abre a ordem de serviço no celular, marca o que aplicou, colhe a assinatura do cliente e conclui. Poucos toques, pra ele de fato usar.",
      },
      {
        title: "No ar, com acompanhamento",
        description:
          "A agenda, o estoque e o financeiro passam a se alimentar do que a equipe registra. Eu acompanho as primeiras semanas e ajusto o que o uso mostrar.",
      },
    ],
    includedTitle: "O que o sistema faz pela dedetizadora",
    included: [
      {
        title: "Ordem de serviço numerada",
        description:
          "Cada visita confirmada vira uma OS com número, equipe escalada e turno, pronta pra imprimir.",
      },
      {
        title: "Execução no celular",
        description:
          "O técnico registra pragas, produtos e quantidades, e colhe a assinatura de quem acompanhou o serviço.",
      },
      {
        title: "Certificado da RDC 622",
        description:
          "Sai na conclusão, com pragas alvo, produtos e registro na Anvisa, prazo de garantia e responsável técnico.",
      },
      {
        title: "Estoque que baixa sozinho",
        description: "O produto usado em cada visita sai do estoque quando o serviço é fechado.",
      },
      {
        title: "Garantia à vista",
        description:
          "As garantias perto de vencer aparecem numa lista, com cliente e serviço, pra equipe avisar e marcar o retorno.",
      },
      {
        title: "Contratos com visitas",
        description:
          "O contrato com visitas que se repetem já gera as datas na agenda, e cada cobrança fica ligada ao serviço.",
      },
    ],
    extras: {
      title: "Também dá pra incluir",
      items: [
        "Orçamentos em quadro, do pedido à aprovação",
        "Contas a receber e inadimplência",
        "Ficha técnica e FISPQ de cada produto",
        "Clientes com vários endereços",
        "Painel com serviços por técnico e por bairro",
      ],
    },
    differential: {
      eyebrow: "Uma corrente só",
      title: "Certificado, garantia e retorno são o mesmo dado",
      icon: "target",
      paragraphs: [
        "O certificado que a Anvisa exige já traz o prazo de garantia. E o fim da garantia é justamente a hora de oferecer o próximo serviço.",
        "Por isso o sistema trata os três como uma corrente: o serviço concluído gera o certificado, a garantia começa a contar e, quando ela está perto de vencer, o cliente aparece na lista de retornos. O documento que a lei manda entregar vira o lembrete da próxima venda.",
      ],
    },
    case: getServicePage("sistema-de-gestao-sob-medida")?.case,
    faqs: [
      {
        question: "O certificado segue a RDC 622 da Anvisa?",
        answer:
          "Segue. Ele sai com pragas alvo, produtos e registro, prazo de garantia e responsável técnico com o registro no conselho. Os dados vêm dos cadastros, então ninguém digita tudo de novo a cada serviço.",
      },
      {
        question: "O técnico precisa de computador?",
        answer:
          "Não. A execução é toda no celular: abrir a ordem de serviço, marcar o que foi aplicado, colher a assinatura e concluir.",
      },
      {
        question: "E se o responsável técnico trocar ou um produto mudar de registro?",
        answer:
          "O certificado guarda uma cópia do que valia no dia do serviço. Trocar o cadastro depois não reescreve documento já entregue.",
      },
      {
        question: "Funciona com contrato de condomínio e de empresa?",
        answer:
          "Funciona. O cliente pode ter vários endereços, e o contrato com visitas que se repetem já coloca as datas na agenda, cada uma com a sua ordem de serviço.",
      },
      {
        question: "Serve pra limpeza de caixa d'água e sanitização?",
        answer:
          "Serve. Os serviços, as pragas e os prazos de garantia são cadastrados por você, então o sistema acompanha o que a empresa oferece.",
      },
      {
        question: "Por que não usar um sistema pronto pra dedetizadora?",
        answer:
          "Às vezes resolve, e se for o seu caso eu digo no diagnóstico. Os prontos cobram mensalidade, muitas vezes por faixa de funcionário, e a empresa se adapta ao software. O sob medida segue a rotina que a sua equipe já tem.",
      },
      {
        question: "Quanto custa?",
        answer:
          "Depende do que entra além da ordem de serviço e do certificado, como contratos, estoque e financeiro. O valor sai fechado na proposta, depois do diagnóstico gratuito. Hospedagem tem custo mensal, pago direto ao fornecedor, e eu passo a estimativa antes de começar.",
      },
      {
        question: "Vocês atendem fora de São Luís?",
        answer:
          "Sim. A Blitz fica em São José de Ribamar e a Trinc em São Luís, mas o sistema roda na internet e o trabalho é feito a distância.",
      },
    ],
  },
]

export function getSectorPage(slug: string) {
  return sectorPages.find((page) => page.slug === slug)
}
