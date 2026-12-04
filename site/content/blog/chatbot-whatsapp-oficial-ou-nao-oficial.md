---
title: "Chatbot de WhatsApp: conexão oficial ou não oficial?"
description: "A conexão não oficial é barata e rápida, mas pode custar o número da empresa. Veja a diferença para a API oficial da Meta, as regras e quanto ela cobra hoje."
date: 2026-12-04
keywords:
  - chatbot de WhatsApp
  - API oficial do WhatsApp
  - WhatsApp Business API
  - número bloqueado no WhatsApp
  - API não oficial do WhatsApp
  - chatbot de WhatsApp em São Luís
draft: false
---

Quem procura um chatbot pro WhatsApp encontra duas ofertas com preços bem diferentes. Uma liga o robô no seu número lendo um QR Code, do mesmo jeito que o WhatsApp Web, e custa pouco. A outra usa a conexão oficial da Meta, pede o cadastro da empresa e cobra por mensagem.

Parece a mesma coisa com preço diferente. Não é. Eu usei as duas no meu próprio sistema de atendimento e, em agosto de 2026, desliguei a não oficial. Aqui está o que muda na prática e como saber qual o fornecedor está te vendendo.

## O que é a conexão não oficial

Ferramentas como Evolution API, Baileys e WPPConnect fazem o sistema se passar pelo WhatsApp Web. Você lê o QR Code com o celular e o robô passa a mandar e receber mensagens como se fosse você digitando. Não depende de aprovação de ninguém, por isso é rápida de montar e barata de manter.

O problema é que a Meta não autoriza esse uso. Pra ela, mensagem automatizada fora das ferramentas autorizadas é violação dos termos do WhatsApp, e a empresa diz na própria [central de ajuda](https://faq.whatsapp.com/5957850900902049/?locale=pt_BR) que combate isso com os recursos que tem, inclusive na Justiça.

## Os três riscos de quem usa a conexão não oficial

### 1. O número pode ser bloqueado, sem aviso

O WhatsApp não divulga o que dispara o bloqueio. Então não dá pra saber se vai acontecer nem quando. E quando acontece, para de funcionar o número que está na fachada, no cartão, no Instagram e no Google, que pra muito negócio é o principal canal de venda.

### 2. O que funciona hoje pode parar amanhã

Cada atualização do WhatsApp pode quebrar a ferramenta, e não existe suporte oficial pra quem reclamar. Foi o que aconteceu no meu CRM: a conexão não oficial parou de entregar mensagem com botão e com lista. O sistema registrava a mensagem como enviada, e ela nunca chegava no celular do cliente. Sem erro e sem aviso. Quem descobre é o cliente que não recebeu, ou o que simplesmente não volta.

### 3. A ferramenta entra na conta inteira

A conexão não oficial é uma sessão de WhatsApp Web aberta num servidor. Quem hospeda o robô tem acesso a tudo o que está naquele número, inclusive grupos e conversas que não têm nada a ver com o atendimento. Num tempo de LGPD, é muito dado de cliente nas mãos de quem você nem sempre conhece.

## O que é a conexão oficial

É a API do WhatsApp Business, a conexão que a Meta faz pra empresas, rodando na infraestrutura dela. A empresa é cadastrada na Meta, e o número é conectado pela própria empresa ou por um provedor de tecnologia aprovado.

O que ela entrega:

- **Botões, listas e formulários dentro da conversa.** O cliente escolhe tocando nas opções, sem digitar. É assim que funciona o [sistema de pedidos que eu fiz pra Arena Power Mix](/setores/delivery): o cliente monta o açaí clicando, dentro do WhatsApp.
- **Mensagem com confirmação.** O sistema sabe se a mensagem foi entregue e lida, e quando falha, sabe o motivo.
- **Nenhum risco por causa da ferramenta.** O número não cai por estar ligado a um sistema, porque esse é o uso previsto pela Meta.

## As regras que vêm junto

A conexão oficial não é carta branca. Ela tem regras, e é melhor conhecer antes de contratar:

- **Janela de 24 horas.** Quando o cliente manda mensagem, abre uma janela de 24 horas em que a empresa responde à vontade. Fora dela, só dá pra mandar modelo de mensagem aprovado pela Meta. Aquele "oi, sumido" em texto livre pra quem não fala com você há uma semana não passa.
- **Permissão do cliente.** Pra empresa puxar a conversa, com lembrete, aviso ou promoção, o cliente precisa ter aceitado receber mensagens dela.
- **Qualidade do número.** Se muita gente bloqueia ou denuncia, a Meta reduz quantas mensagens o número pode mandar e, se continuar, bloqueia. A diferença é que a regra é pública e a nota aparece no painel, então dá pra ver o problema antes de ele virar bloqueio.

## Quanto custa a conexão oficial hoje

Desde julho de 2025, a Meta cobra por mensagem, e o valor depende do tipo. Pelas regras que valem agora:

- **Modelos de mensagem** (marketing, utilidade e autenticação) são cobrados por mensagem, com preço por país. Marketing é o mais caro.
- **Respostas dentro da janela de 24 horas** têm 1.000 mensagens por mês sem custo em cada número. Até setembro de 2026 eram todas gratuitas. Desde outubro, a cobrança começa na milésima primeira.
- **Conversa que começa por anúncio** que leva direto pro WhatsApp tem um período sem cobrança, que pode chegar a 7 dias.
- **No Brasil, a cobrança em reais** começou em 2026, faturada pela Facebook Brasil.

A tabela completa está na [página de preços da Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing). Pra negócio local, que mais responde do que dispara, a conta costuma ser pequena. O que pesa é campanha de marketing pra base inteira. Hospedagem do sistema e uso da IA são custos à parte, pagos aos fornecedores.

## E o WhatsApp no celular, continua?

Esse era o maior motivo pra escolher a não oficial: a API oficial exigia tirar o número do aplicativo. Desde 2025 existe a coexistência. O mesmo número funciona no WhatsApp Business do celular e na conexão oficial ao mesmo tempo, e o histórico recente das conversas vem junto pro sistema.

Duas condições: abrir o aplicativo no celular pelo menos uma vez a cada 14 dias, senão a conexão cai, e aceitar que alguns recursos do aplicativo, como mensagem temporária, ficam desligados nas conversas. Esse tipo de conexão é feito por um provedor aprovado pela Meta, pelo cadastro dela.

## E a IA? Pode atender pela conexão oficial?

Pode. As regras da Meta miram o assistente de IA de uso geral, em que a IA é o próprio produto. Empresa que usa IA pra atender o próprio cliente, tirando dúvida, mostrando o cardápio ou marcando horário, está dentro do uso previsto.

O que eu recomendo é deixar a IA na borda e o botão no meio. Ela responde dúvida e chama uma pessoa quando precisa. O que vira pedido, preço e agenda passa por opção fechada, que não depende de a IA ter entendido certo.

## Como saber qual conexão o fornecedor usa

Antes de contratar, faça quatro perguntas:

1. **A conexão passa por um cadastro da empresa na Meta, com login no Facebook?** Se é só ler um QR Code e pronto, é não oficial.
2. **Ele fala em janela de 24 horas e modelo aprovado?** Quem usa a oficial convive com isso todo dia. Se ele diz que dá pra mandar qualquer coisa pra qualquer pessoa a qualquer hora, desconfie.
3. **Promete disparo em massa ilimitado e barato?** É o sinal mais comum de conexão não oficial.
4. **Ele é provedor aprovado pela Meta, ou trabalha com um?** Pergunte o nome e confira.

## Onde eu entro

Eu fiz essa troca no meu próprio sistema antes de oferecer pra qualquer cliente. A Trinc Tecnologies é empresa verificada na Meta e aprovada como provedora de tecnologia, o cadastro que permite ligar o WhatsApp de clientes pela API oficial, no número que eles já usam e com o aplicativo no celular.

Se você quer [um atendente com IA no WhatsApp](/servicos/atendimento-ia-whatsapp) ou um [sistema de pedidos dentro da conversa](/setores/delivery), a primeira conversa é um diagnóstico gratuito: a gente vê como os clientes chegam hoje, o que dá pra automatizar e quanto vai custar por mês. Atendo empresas de São Luís e região.

[Bora conversar](/#contato).
