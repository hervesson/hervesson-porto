import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Search,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react"
import { ChatDemo } from "@/components/ui/chat-demo"
import { CrmDemo, ProcessDemo } from "@/components/ui/service-demos"
import { ContactCta } from "@/components/sections/contact-cta"
import { JsonLd } from "@/components/json-ld"
import { site } from "@/lib/site"
import { formatBRL, getServicePage, servicePages } from "@/lib/servicos"
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema"

// Só existem as páginas listadas em lib/servicos.ts. Qualquer outro endereço
// em /servicos/ dá 404, em vez de gerar página vazia.
export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const page = getServicePage(slug)
  if (!page) return {}

  const url = `/servicos/${slug}`
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: "website",
      siteName: site.name,
      locale: "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  }
}

const visuals = { chat: ChatDemo, crm: CrmDemo, process: ProcessDemo }
const icons = { shield: ShieldCheck, wrench: Wrench, target: Target, search: Search }

// Link de WhatsApp com a mensagem já dizendo de qual página a pessoa veio, pra
// saber no atendimento qual serviço trouxe o contato.
function whatsappFor(serviceName: string) {
  const text = `Oi, Hervesson! Vi a página de ${serviceName} e quero fazer o diagnóstico gratuito.`
  return `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
}

function SectionHeading({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow?: string
  title: string
  center?: boolean
}) {
  return (
    <div className={center ? "max-w-3xl mx-auto text-center space-y-3" : "max-w-3xl space-y-3"}>
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
    </div>
  )
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getServicePage(slug)
  if (!page) notFound()

  const waUrl = whatsappFor(page.name)
  const Visual = page.visual ? visuals[page.visual] : null
  const DifferentialIcon = page.differential ? icons[page.differential.icon] : null
  const path = `/servicos/${page.slug}`

  return (
    <>
      <JsonLd
        data={graph(
          serviceSchema(page),
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: page.name, path },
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
              <li>
                <Link href="/#solucoes" className="hover:text-foreground transition-colors">
                  Soluções
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li aria-current="page" className="text-gray-300">
                {page.name}
              </li>
            </ol>
          </nav>

          <div
            className={
              Visual
                ? "grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
                : "max-w-3xl"
            }
          >
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
                {page.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">{page.intro}</p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand text-white font-medium px-7 py-3.5 hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="w-5 h-5" />
                  Fazer o diagnóstico gratuito
                </a>
                {page.price && (
                  <a
                    href="#investimento"
                    className="inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/15 font-medium px-7 py-3.5 hover:bg-white/5 transition-colors"
                  >
                    Quanto custa
                  </a>
                )}
              </div>
            </div>
            {Visual && (
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-end">
                <Visual />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* O problema */}
      <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-12">
          <SectionHeading eyebrow="O problema" title={page.problem.title} />
          <div className="grid gap-6 md:grid-cols-3">
            {page.problem.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 space-y-3"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-12">
        <SectionHeading eyebrow="Como funciona" title={page.stepsTitle} />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((step, i) => (
            <li key={step.title} className="space-y-3 border-t border-black/10 dark:border-white/10 pt-6">
              <span className="text-4xl font-semibold text-brand/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* O que está incluído */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20 space-y-12">
        <SectionHeading eyebrow="O que está incluído" title={page.includedTitle} />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {page.included.map((item) => (
            <div key={item.title} className="flex gap-4">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Check className="w-4 h-4" />
              </span>
              <div className="space-y-1">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
        {page.extras && (
          <div className="rounded-2xl border border-black/5 dark:border-white/10 p-7 space-y-4">
            <h3 className="font-semibold">{page.extras.title}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {page.extras.items.map((extra) => (
                <li
                  key={extra}
                  className="rounded-full border border-black/10 dark:border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-700 dark:text-gray-200"
                >
                  {extra}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Diferencial */}
      {page.differential && DifferentialIcon && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
          <div className="relative overflow-hidden rounded-3xl border border-brand/20 bg-brand/[0.06] px-6 py-12 md:px-14">
            <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-brand">
                <DifferentialIcon className="w-7 h-7" />
              </span>
              <div className="space-y-5">
                <SectionHeading eyebrow={page.differential.eyebrow} title={page.differential.title} />
                {page.differential.paragraphs.map((p) => (
                  <p key={p} className="max-w-3xl text-gray-600 dark:text-gray-300">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Caso real */}
      {page.case && (
        <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-black/5 dark:border-white/5">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="space-y-6">
              <SectionHeading eyebrow="Caso real" title={page.case.title} />
              <div className="flex items-center gap-4">
                {page.case.logo && (
                  <Image
                    src={page.case.logo.src}
                    alt={`Logo ${page.case.client}`}
                    width={page.case.logo.width}
                    height={page.case.logo.height}
                    className="h-16 w-auto max-w-[200px] rounded-xl object-contain border border-black/5 dark:border-white/10"
                  />
                )}
                <div>
                  <p className="font-semibold">{page.case.client}</p>
                  <p className="text-sm text-gray-500">{page.case.segment}</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">{page.case.before}</p>
              {page.case.url && (
                <a
                  href={page.case.url}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                >
                  Ver o site no ar
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Como ficou</p>
              <ul className="space-y-4">
                {page.case.after.map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700 dark:text-gray-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <blockquote className="border-l-2 border-brand pl-4 italic text-gray-700 dark:text-gray-200">
                {page.case.takeaway}
              </blockquote>
              <Link
                href="/clientes"
                className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-foreground transition-colors"
              >
                Ver todos os clientes e projetos
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Investimento */}
      {page.price && (
        <section id="investimento" className="max-w-7xl mx-auto px-4 md:px-8 py-20 scroll-mt-16">
          <div className="grid gap-10 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 md:p-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <SectionHeading eyebrow="Investimento" title="Quanto custa" />
              <p className="text-gray-600 dark:text-gray-300">{page.price.summary}</p>
              <ul className="space-y-2.5 pt-2">
                {page.price.notes.map((note) => (
                  <li key={note} className="flex gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <Check className="mt-0.5 w-4 h-4 shrink-0 text-brand" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#1e1f24] border border-white/10 p-8 text-center space-y-4">
              <p className="text-sm text-gray-400">Implantação a partir de</p>
              <p className="text-5xl font-semibold tracking-tight text-white tabular-nums">
                {formatBRL(page.price.from)}
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand text-white font-medium px-7 py-3 hover:opacity-90 transition-opacity"
              >
                Ver o valor pro meu caso
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Perguntas frequentes */}
      <section className="max-w-3xl mx-auto px-4 md:px-8 py-20 space-y-10">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" center />
        <div className="divide-y divide-black/5 dark:divide-white/10 border-y border-black/5 dark:border-white/10">
          {page.faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown className="w-5 h-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-gray-600 dark:text-gray-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  )
}
