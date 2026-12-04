import Image from "next/image"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { site } from "@/lib/site"
import { servicePages } from "@/lib/servicos"
import { sectorPages } from "@/lib/setores"

const nav = [
  { label: "Clientes", href: "/clientes" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 dark:border-white/10 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/img/logo-light.png"
            alt="Logo Hervesson Porto"
            width={36}
            height={36}
            className="rounded-lg dark:hidden"
          />
          <Image
            src="/img/logo-dark.png"
            alt="Logo Hervesson Porto"
            width={36}
            height={36}
            className="rounded-lg hidden dark:block"
          />
          <span className="font-semibold tracking-tight">{site.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
          {/* Soluções abre a lista das páginas de serviço. É CSS puro (hover e
              foco do teclado), então os links saem no HTML e o Google os lê
              em toda página do site. */}
          <div className="group relative">
            <Link
              href="/#solucoes"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              Soluções
              <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-1/2 top-full -translate-x-1/2 pt-3">
              <ul className="w-72 rounded-2xl border border-black/5 dark:border-white/10 bg-background p-2 shadow-xl">
                {servicePages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/servicos/${page.slug}`}
                      className="block rounded-xl px-4 py-3 text-foreground hover:bg-white/5 transition-colors"
                    >
                      {page.name}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-black/5 dark:border-white/10 pt-1">
                  <p className="px-4 pt-2 pb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                    Por setor
                  </p>
                </li>
                {sectorPages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/setores/${page.slug}`}
                      className="block rounded-xl px-4 py-3 text-foreground hover:bg-white/5 transition-colors"
                    >
                      {page.sector}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-black/5 dark:border-white/10 pt-1">
                  <Link
                    href="/#solucoes"
                    className="block rounded-xl px-4 py-3 text-gray-500 hover:text-foreground hover:bg-white/5 transition-colors"
                  >
                    Todas as soluções
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-brand text-white text-sm font-medium px-4 py-2 hover:opacity-90 transition-opacity"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </header>
  )
}
