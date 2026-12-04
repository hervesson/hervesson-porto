import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { AtSign, Briefcase, ChevronRight, Mail, MessageCircle } from "lucide-react"
import { ContactCta } from "@/components/sections/contact-cta"
import { JsonLd } from "@/components/json-ld"
import { servedCompanies } from "@/lib/clientes"
import { legal } from "@/lib/legal"
import { SCHEMA_IDS, breadcrumbSchema, graph } from "@/lib/schema"
import { servicePages } from "@/lib/servicos"
import { site } from "@/lib/site"

const title = "Sobre Hervesson Porto e a Trinc Tecnologies"
const description =
  "Hervesson Porto é desenvolvedor de software e fundador da Trinc Tecnologies, empresa de sistemas, CRM e IA aplicada a negócios em São Luís (MA)."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sobre" },
  openGraph: {
    title,
    description,
    url: "/sobre",
    type: "profile",
    siteName: site.name,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
}

// Dados que batem com o Cartão CNPJ. O endereço vai só até a cidade, como nos
// dados estruturados (ver lib/schema.ts), pra não contradizer o Google Meu
// Negócio se ele for cadastrado como empresa que atende na região.
const companyFacts = [
  { label: "Razão social", value: legal.razaoSocial },
  { label: "Nome fantasia", value: legal.nomeFantasia },
  { label: "CNPJ", value: legal.cnpj },
  { label: "Fundação", value: "10 de dezembro de 2021" },
  { label: "Sede", value: `${site.company.city}, ${site.company.region}` },
  { label: "Fundador", value: site.name },
]

const principles = [
  {
    title: "Credibilidade acima de hype",
    description:
      "IA entra onde reduz perda de venda e retrabalho, não onde está na moda. Se uma planilha bem feita resolve, eu digo.",
  },
  {
    title: "Você fala com quem constrói",
    description:
      "Sem atendente repassando recado. Quem entende a sua operação é quem escreve o sistema e acompanha o resultado.",
  },
  {
    title: "Processo antes de ferramenta",
    description:
      "Ferramenta nova em cima de processo bagunçado só deixa a bagunça mais cara. Primeiro a estrutura, depois o software.",
  },
  {
    title: "O ganho do cliente, não o vexame",
    description:
      "Nos casos que eu mostro aparece o que melhorou. O que não funcionava antes fica entre mim e o cliente.",
  },
]

export default function SobrePage() {
  const profiles = [
    { label: site.instagramHandle, href: site.instagram, icon: AtSign },
    { label: "WhatsApp", href: site.whatsappUrl, icon: MessageCircle },
    { label: site.email, href: `mailto:${site.email}`, icon: Mail },
    ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin, icon: Briefcase }] : []),
  ]

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "AboutPage",
            "@id": `${site.url}/sobre#page`,
            url: `${site.url}/sobre`,
            name: title,
            description,
            inLanguage: "pt-BR",
            mainEntity: { "@id": SCHEMA_IDS.person },
            about: [{ "@id": SCHEMA_IDS.person }, { "@id": SCHEMA_IDS.business }],
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Sobre", path: "/sobre" },
          ]),
        )}
      />

      {/* Topo */}
      <section className="relative">
        <div className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_40%_60%_at_30%_-10%,rgba(0,144,255,0.18),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-20">
          <nav aria-label="Você está em" className="mb-10 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Início
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-gray-300">
                Sobre
              </li>
            </ol>
          </nav>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
            <Image
              src="/img/foto-perfil.png"
              alt="Hervesson Porto, fundador da Trinc Tecnologies"
              width={1023}
              height={1537}
              priority
              className="w-full max-w-sm mx-auto lg:mx-0 rounded-2xl border border-black/5 dark:border-white/10 shadow-lg"
            />
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
                Hervesson Porto
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Desenvolvedor de software e fundador da {site.company.name}, em São Luís, no
                Maranhão.
              </p>
              {/* Frase declarativa, em terceira pessoa: é o trecho que buscadores e
                  IAs citam quando alguém pergunta quem é ele ou o que é a Trinc. */}
              <div className="rounded-2xl border border-brand/20 bg-brand/[0.06] p-6">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand mb-2">
                  Em uma frase
                </p>
                <p className="text-gray-700 dark:text-gray-200">
                  Hervesson Porto é especialista em TI e IA aplicada a negócios e fundador da{" "}
                  {site.company.name}, empresa de tecnologia de São Luís (MA) que desenvolve
                  sistemas de gestão, atendimento com IA no WhatsApp, automações e sites pra
                  empresas que precisam de estrutura e não têm um time de tecnologia.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={site.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand text-white font-medium px-7 py-3.5 hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-5 h-5" />
                  Fazer o diagnóstico gratuito
                </a>
                <Link
                  href="/clientes"
                  className="inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 font-medium px-7 py-3.5 hover:bg-white/5 transition-colors"
                >
                  Ver clientes e projetos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trajetória */}
      <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-black/5 dark:border-white/5">
        <div className="max-w-3xl mx-auto px-4 md:px-8 py-20 space-y-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Trajetória</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Antes de falar de TI, eu construí ela
          </h2>
          <div className="space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed">
            <p>
              Minha base é desenvolvimento de software: React, React Native e Next.js. Entreguei
              aplicativos de ponta a ponta pra startups brasileiras e uma empresa internacional, do
              primeiro código à publicação na loja. Não aprendi tecnologia em palestra, aprendi
              entregando.
            </p>
            <p>
              Trabalhando com empresas de vários tamanhos, vi o mesmo padrão se repetir: o problema
              quase nunca é falta de ferramenta. É falta de estrutura. Cadastro espalhado, processo
              que depende de uma pessoa, decisão tomada no feeling porque o dado não existe.
            </p>
            <p>
              Em dezembro de 2021 fundei a {site.company.name}, em São Luís, pra levar essa
              estrutura a empresários que tocam o negócio sem um time de tecnologia por trás. Sigo
              estudando, como graduando em Análise e Desenvolvimento de Sistemas, porque tecnologia
              muda rápido demais pra quem para.
            </p>
            <p>
              Sou cristão, e a fé é um dos pilares do que eu publico no Instagram, junto com gestão,
              software, marketing e IA.
            </p>
          </div>
          <div className="space-y-4 pt-4">
            <h3 className="font-semibold">Empresas que já atendi</h3>
            <ul className="flex flex-wrap gap-2">
              {servedCompanies.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-black/10 dark:border-white/15 px-3.5 py-1.5 text-sm text-gray-700 dark:text-gray-200"
                >
                  {name}
                </li>
              ))}
            </ul>
            <Link
              href="/clientes"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
            >
              Ver o que foi feito pra cada uma
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Como eu trabalho */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">Como eu trabalho</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Quatro coisas que não mudam de cliente pra cliente
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {principles.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 space-y-2"
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* A empresa */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid gap-10 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 md:p-12 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">A empresa</p>
            <h2 className="text-3xl font-semibold tracking-tight">{site.company.name}</h2>
            <p className="text-gray-600 dark:text-gray-300">
              A {site.company.name} é a empresa por trás do meu trabalho: contratos, notas fiscais e
              a conexão oficial com o WhatsApp passam por ela. É empresa verificada na Meta e
              aprovada como Tech Provider, o cadastro que permite conectar o WhatsApp de clientes
              pela API oficial.
            </p>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2 pt-2">
              {companyFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-gray-500 dark:text-gray-400">{fact.label}</dt>
                  <dd className="text-sm font-medium tabular-nums">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-5">
            <h3 className="font-semibold">O que a {site.company.name} faz</h3>
            <ul className="divide-y divide-black/5 dark:divide-white/10 border-y border-black/5 dark:border-white/10">
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/servicos/${page.slug}`}
                    className="flex items-center justify-between gap-4 py-4 hover:text-brand transition-colors"
                  >
                    {page.name}
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="font-semibold pt-4">Onde me encontrar</h3>
            <ul className="space-y-2.5 text-sm text-gray-600 dark:text-gray-300">
              {profiles.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
                  >
                    <p.icon className="w-4 h-4" />
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  )
}
