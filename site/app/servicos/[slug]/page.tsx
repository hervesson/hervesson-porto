import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { ServiceLanding } from "@/components/landing/service-landing"
import { site } from "@/lib/site"
import { getServicePage, servicePages } from "@/lib/servicos"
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

export default async function ServicoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = getServicePage(slug)
  if (!page) notFound()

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
      <ServiceLanding
        page={page}
        selfPath={path}
        crumbs={[
          { name: "Início", href: "/" },
          { name: "Soluções", href: "/#solucoes" },
          { name: page.name },
        ]}
      />
    </>
  )
}
