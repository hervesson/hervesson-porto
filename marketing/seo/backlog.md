# Backlog de SEO e presença

> Aberto em 2026-11-11, depois de ver como a "Trinc Tecnologies" aparecia no Google: a busca
> sugeria "Trinca Technologies", a IA do Google citava o Serasa como fonte e, do site, só aparecia a
> página de Termos. O item 2 do plano (site declarar a empresa) foi feito e publicado no mesmo dia.
> O resto fica aqui, em ordem de impacto.

## Fazer primeiro

- [ ] **Resolver a home local antes de qualquer outro deploy dela.** `site/app/page.tsx` tem uma
      alteração do Hervesson que nunca foi commitada: `Clients` duas vezes, a seção de contato
      trocada pelo ícone `Contact` do lucide, e três títulos soltos no fim ("Entre em contato",
      "Vamos construir a melhor empresa do mundo !!!!!", "Trinc tecnologies !"). Ficou de fora do
      commit de 2026-11-11 de propósito. Confirmar se era teste e desfazer, ou terminar
- [ ] **Search Console:** verificar o domínio, enviar o `sitemap.xml` e pedir a indexação da home
      depois do deploy de 2026-11-11
- [ ] **Terminar e verificar o Google Meu Negócio** com o nome "Trinc Tecnologies". Serviços e
      descrição prontos em `03-gmb-servicos.md`. Decidir se esconde o endereço (empresa que atende
      na região) ou mostra. Os dados estruturados do site vão só até a cidade, então combinam com as
      duas escolhas

## Consistência e ligações

- [ ] **Nome, telefone e cidade iguais em todo lugar:** site, Google Meu Negócio, bio do Instagram,
      LinkedIn
- [ ] **Ligar os perfis no site** (`sameAs` em `site/lib/schema.ts`): hoje só o Instagram. Incluir
      LinkedIn, Google Meu Negócio e um Instagram da Trinc, se existir
- [ ] **Página da empresa no LinkedIn** com o mesmo nome e o link do site

## Fazer outros sites falarem da Trinc

- [ ] **Crédito no site da A Lista Área 98** como desenvolvedora, que já é contrapartida da parceria
- [ ] **Crédito no rodapé do site dos outros clientes**, com link
- [ ] **Avaliações no Google Meu Negócio:** pedir aos clientes atendidos. Responder usando
      `/responder-avaliacoes`

## Conteúdo que as IAs conseguem citar

- [ ] **Cases publicados com o nome da empresa:** Dr. Porto, Arena Power Mix, Blitz. Com número
      quando o cliente autorizar
- [ ] Rodar a skill `/seo` completa (pesquisa de demanda, concorrência e o passo 8 de GEO) quando
      os itens acima estiverem de pé

## Observação

A sugestão "Trinca Technologies" vem também da grafia: "Tecnologies" não é palavra em inglês nem em
português. Ela tende a sumir com os sinais acima. Corrigir o registro na Junta Comercial é outra
decisão, já anotada em `_memoria/empresa.md`, e não é necessária pra isso.
