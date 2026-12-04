import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { ContactCta } from "@/components/sections/contact-cta"
import { JsonLd } from "@/components/json-ld"
import { getClientCases, otherClients } from "@/lib/clientes"
import { breadcrumbSchema, graph, serviceSchemaId } from "@/lib/schema"
import { site } from "@/lib/site"

const title = "Clientes e projetos: sistemas, sites e IA"
const description =
  "Projetos da Trinc Tecnologies: prazos automáticos pra advocacia, gestão pra dedetizadora, pedidos no WhatsApp pra açaiteria e site pra costuraria."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/clientes" },
  openGraph: {
    title,
    description,
    url: "/clientes",
    type: "website",
    siteName: site.name,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description },
}

export default function ClientesPage() {
  const cases = getClientCases()

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${site.url}/clientes#page`,
            url: `${site.url}/clientes`,
            name: title,
            description,
            inLanguage: "pt-BR",
            // Cada caso aponta pro serviço que ele comprova.
            hasPart: cases.map((c) => ({ "@id": serviceSchemaId(c.service.slug) })),
          },
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Clientes", path: "/clientes" },
          ]),
        )}
      />

      <section className="relative">
        <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_40%_60%_at_30%_-10%,rgba(0,144,255,0.18),transparent)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-16">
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
                Clientes
              </li>
            </ol>
          </nav>
          <div className="max-w-3xl space-y-5">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
              Clientes e projetos
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              O que foi construído pra cada empresa e o que mudou na rotina dela. Do atendimento no
              WhatsApp ao sistema de gestão, cada projeto nasceu do jeito que o cliente já
              trabalhava.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-8 space-y-8">
        {cases.map((c) => (
          <article
            key={c.client}
            className="grid gap-10 rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-white/[0.03] p-7 md:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                {c.logo && (
                  <Image
                    src={c.logo.src}
                    alt={`Logo ${c.client}`}
                    width={c.logo.width}
                    height={c.logo.height}
                    className="h-14 w-auto max-w-[180px] rounded-xl object-contain border border-black/5 dark:border-white/10"
                  />
                )}
                <div>
                  <p className="font-semibold">{c.client}</p>
                  <p className="text-sm text-gray-500">{c.segment}</p>
                </div>
              </div>
              <Link
                href={`/servicos/${c.service.slug}`}
                className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand hover:bg-brand/20 transition-colors"
              >
                {c.service.name}
              </Link>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{c.title}</h2>
              <p className="text-gray-600 dark:text-gray-300">{c.before}</p>
            </div>
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">Como ficou</p>
              <ul className="space-y-4">
                {c.after.map((item) => (
                  <li key={item} className="flex gap-3 text-gray-700 dark:text-gray-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <blockquote className="border-l-2 border-brand pl-4 italic text-gray-700 dark:text-gray-200">
                {c.takeaway}
              </blockquote>
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1 text-sm font-medium">
                <Link
                  href={`/servicos/${c.service.slug}`}
                  className="inline-flex items-center gap-1 text-brand hover:underline"
                >
                  Como funciona e quanto custa
                  <ChevronRight className="w-4 h-4" />
                </Link>
                {c.more && (
                  <Link
                    href={c.more.href}
                    className="inline-flex items-center gap-1 text-brand hover:underline"
                  >
                    {c.more.label}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-foreground transition-colors"
                  >
                    Ver o site no ar
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      {otherClients.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight">Outros clientes</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherClients.map((client) => (
              <div
                key={client.name}
                className="rounded-2xl border border-black/5 dark:border-white/10 p-6 space-y-3"
              >
                {client.logo && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={client.logo} alt={`Logo ${client.name}`} className="h-10 w-auto" />
                )}
                <p className="font-semibold">{client.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{client.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ContactCta />
    </>
  )
}
