# Empresa

> Memória central do negócio. O Claude lê esse arquivo antes de cada resposta.
> Preenchido pelo `/instalar` — você pode editar a qualquer momento.

**Nome:** Hervesson Porto
**Negócio:** Marca pessoal (pessoa jurídica por trás: Trinc Tecnologies LTDA)
**O que faz:** Aplica TI dentro de empresas para tomada estratégica de decisões e growth — desenvolvimento de software, IA, gestão, e começando a atuar também com marketing
**Perfil:** Solopreneur / criador solo
**Atende clientes:** Empresários com dificuldade de organização, processos manuais e sem um TI forte como background
**Equipe:** Trabalha sozinho no momento
**Ferramentas:** —
**Principais entregas:** Soluções de TI com IA aplicada a negócios

## Carteira de clientes (levantada em 2026-08-12)

- **Dr. Porto Advogado** (OAB-MA 30877) — sistema que puxa direto do Diário de Justiça, identifica prazo e avisa antes de vencer. 39 processos e 91 intimações capturados automaticamente. **É o case com a prova mais forte** — números agregados, publicáveis. Reel pronto em `marketing/conteudo/reel-case-advocacia-2026-08-11/`, ⚠️ pendente de autorização dele (a foto de bastidor identifica o escritório pelo nome)
- **Quallit** — cliente mais antigo. Contratou apps internos (uso interno da empresa deles)
- **Zig Zag Help** — empresa de costura, da irmã do Hervesson. Na seção de clientes desde 2026-07-11
- **Studio Gleice Pacheco** — desde 2026-07-25
- **Arena Power Mix** (dono: Naylson) — açaiteria, cliente desde 2026-08-04. Sistema de pedidos pelo WhatsApp: o cliente monta o pedido clicando dentro da conversa, paga (Pix, cartão ou dinheiro na entrega), o pedido cai direto na cozinha e ele acompanha cada passo. Projeto completo em `../ArenaPowerMix/projeto.md`. Reel da entrega em `marketing/conteudo/reel-arena-power-mix-2026-08-31/`
- **Jeily Nails** — proposta enviada em 2026-07-27 (`saidas/propostas/jeily-nails-2026-07-27/`), fechamento não confirmado
- **Blitz Saúde Ambiental** (dono: Rosinaldo, amigo) — dedetização e limpeza de reservatórios em São José de Ribamar. **Contrato fechado em 2026-08-31: R$ 3.000, sistema de gestão completo.** Workspace próprio em `../BlitzSaudeAmbiental/`. Logo adicionada em `site/public/img/clientes/blitz-saude-ambiental.jpg` em 2026-09-09 (origem: `../BlitzSaudeAmbiental/identidade/logo-alta.jpg`)
- **Priscilla Presentes** (Rebeca) — loja de presentes e personalizados em Vitória do Mearim. Proposta de 2026-08-29 em `saidas/propostas/priscilla-presentes-2026-08-29/`: gerador de arte com IA (R$ 2.000) + gestão (R$ 1.750)
- **Barbearia do Léo Porto** (primo) — 3 unidades, 6 barbeiros, corte a R$ 25 (40% barbeiro / 60% casa). Projeto de sistema próprio em `saidas/propostas/barbearia-leo-2026-09-01/`, ainda sem proposta enviada
- **Limax** (dono: Leandro) — ver seção abaixo

Há mais logos em `site/public/img/clientes/` com nome de arquivo não identificável — conferir e nomear quando houver oportunidade.

## Limax: ponto eletrônico (levantado em 2026-09-01, na empresa)

Empresa de **serviços terceirizados**, cliente principal o **Grupo Ceuma**.
**200 empregados**, espalhados por vários postos de trabalho.

**O que ele quer:** ponto eletrônico com biometria ou facial, registrando todos os
eventos, com o controle fechado no fim do mês.

**Decisão do Leandro (dele, não sugestão nossa):** começar com **iDClass**
(REP-C homologado, Control iD) no Ceuma, que é o cliente mais exigente, rodando
em **um campus só**. Depois, usando a mesma base, ponto pelo celular nos demais
postos, que têm menos gente.

**O que o nosso sistema é nessa arquitetura:** não é o registrador, é a camada de
tratamento. Fechamento do mês, hora extra, falta, atraso, intervalo, adicional
noturno, banco de horas, escala e relatório pra folha. O aparelho registra, o
sistema organiza.

**O que a lei impõe:**
- Mais de 20 empregados por estabelecimento: controle obrigatório (art. 74 da CLT,
  redação da Lei 13.874/2019). Com 200, não há dúvida
- Portaria MTP 671/2021 define três formas: **REP-C** (aparelho homologado,
  INMETRO), **REP-A** (alternativo, só com convenção coletiva) e **REP-P**
  (software, exige registro no INPI, certificado ICP-Brasil, assinatura PAdES no
  comprovante e CAdES no AFD, e registros imutáveis)
- ⚠️ **A fase do celular sai do REP-C.** Vira REP-A se a convenção coletiva
  autorizar, ou REP-P se não autorizar. É a diferença entre semanas de trabalho e
  alguns milhares de reais
- **LGPD:** biometria de 200 pessoas é dado sensível em larga escala, classificado
  como alto risco pela Resolução ANPD 2/2022, o que exige relatório de impacto. E
  consentimento de empregado é base legal frágil, por causa da assimetria da
  relação
- **Terceirização:** o Ceuma responde de forma subsidiária pelas obrigações
  trabalhistas da Limax. Ponto malfeito vira problema do contrato dele, o que joga
  a favor do projeto

**Custos de referência levantados:**
- iDClass Bio (digital): cerca de R$ 1.550. iDClass Facial: cerca de R$ 2.490
- Bateria nobreak é acessório à parte, segura 4h registrando sem energia. O
  relógio interno de 1.440h (60 dias) já vem de fábrica, mas serve só pra não
  perder a hora
- Atenção: **iDFace e iDAccess são controle de acesso, não REP homologado.** Mais
  baratos, mas não servem como REP-C
- Caminho REP-P, se um dia for necessário: INPI R$ 185 (código 730, conferir
  reajuste de ago/2025) e e-CNPJ A1 de R$ 150 a R$ 280 por ano

**Pendências (Leandro ficou de mandar):**
- [ ] **Convenção coletiva** do sindicato, que decide REP-A ou REP-P na fase 2
- [ ] Modelo exato do iDClass e se vem com API liberada
- [ ] Quantos postos de trabalho no total
- [ ] Quanto ele gasta hoje com controle de ponto
- [ ] O que é o "turn off" que ele quer eliminar (dito na conversa, não entendido)

**Padrão da carteira:** negócio local de São Luís onde perder mensagem é perder dinheiro — vive de agenda, pedido no WhatsApp ou prazo. É exatamente o que o CRM + atendimento com IA resolve. Advocacia é o setor com playbook mais promissor (prova numérica + setor desestruturado).

## Contexto adicional

O foco do MazyOS aqui é construir a **imagem pessoal de Hervesson Porto**, não uma marca empresarial — mesmo que exista uma pessoa jurídica (Trinc Tecnologies LTDA) por trás das operações formais (notas fiscais, contratos).

## Dados da empresa (conferidos no Cartão CNPJ em 2026-08-04)

- **Razão social:** Trinc Tecnologies LTDA — **sem o "h"**, é assim na Receita
- **Nome fantasia:** Trinc American Tecnologies
- **CNPJ:** 44.553.073/0001-86 · aberta em 10/12/2021 · porte ME · situação ativa
- **Endereço:** Rua Torres Soares, 105 — Vila Esperança, São Luís/MA, CEP 65.095-485
- **CNAE principal:** 63.11-9-00 — Tratamento de dados, provedores de serviços de aplicação e hospedagem na internet (cobre a plataforma de WhatsApp)

**Regra de uso do nome (decidida em 2026-08-04):** "Trinc" sozinho como marca em
texto de marketing; **"Trinc Tecnologies LTDA" em todo contexto legal e de
cadastro** — nota fiscal, contrato, política de privacidade, termos, verificação
da Meta, Mercado Pago, banco. A grafia "Trinc Technologies" (com "h") não existe
oficialmente e foi eliminada do repositório.

**Pendência anotada:** a grafia "Tecnologies" não é inglês nem português —
provável deslize no registro de 2021. Dá pra corrigir por alteração contratual na
Junta Comercial, mas obriga a recadastrar tudo. Reavaliar quando houver fôlego;
não é bloqueio pra nada hoje.
