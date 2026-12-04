import Image from "next/image"
import Link from "next/link"
import { AtSign, Briefcase, Mail } from "lucide-react"
import { site } from "@/lib/site"
import { legal } from "@/lib/legal"
import { servicePages } from "@/lib/servicos"
import { sectorPages } from "@/lib/setores"

export function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <Image
              src="/img/logo-light.png"
              alt="Logo Hervesson Porto"
              width={32}
              height={32}
              className="rounded-lg dark:hidden"
            />
            <Image
              src="/img/logo-dark.png"
              alt="Logo Hervesson Porto"
              width={32}
              height={32}
              className="rounded-lg hidden dark:block"
            />
            <span className="font-semibold tracking-tight">{site.name}</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {site.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <AtSign className="w-4 h-4" /> {site.instagramHandle}
          </a>
          {site.linkedin && (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Briefcase className="w-4 h-4" /> LinkedIn
            </a>
          )}
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4" /> {site.email}
          </a>
          {servicePages.map((page) => (
            <Link
              key={page.slug}
              href={`/servicos/${page.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {page.name}
            </Link>
          ))}
          {sectorPages.map((page) => (
            <Link
              key={page.slug}
              href={`/setores/${page.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {page.name}
            </Link>
          ))}
          <Link
            href="/sobre"
            className="hover:text-foreground transition-colors"
          >
            Sobre
          </Link>
          <Link
            href="/clientes"
            className="hover:text-foreground transition-colors"
          >
            Clientes e projetos
          </Link>
          <Link
            href="/blog"
            className="hover:text-foreground transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/privacidade"
            className="hover:text-foreground transition-colors"
          >
            Política de Privacidade
          </Link>
          <Link
            href="/termos"
            className="hover:text-foreground transition-colors"
          >
            Termos de Uso
          </Link>
        </div>
      </div>
      <div className="border-t border-black/5 dark:border-white/10 py-5 text-center text-xs text-gray-500 dark:text-gray-500">
        {/* Razão social exata da Receita + CNPJ: a análise de integridade da
            Meta cruza o que o site diz com o registro oficial. Divergência de
            nome empresarial é causa comum de reprovação. */}
        © {new Date().getFullYear()} Hervesson Porto · {legal.razaoSocial} · CNPJ{" "}
        {legal.cnpj}
      </div>
    </footer>
  )
}
