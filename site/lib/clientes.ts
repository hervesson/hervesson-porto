import { servicePages, type ServicePage } from "./servicos"

// A página /clientes não tem texto próprio de caso: ela lê o caso que já está
// escrito em cada página de serviço (lib/servicos.ts). Assim existe uma versão
// só de cada caso, e corrigir num lugar corrige nos dois.

// Ordem em que os casos aparecem: primeiro o que tem a prova mais forte.
// Página de serviço nova com caso entra no fim, sem precisar mexer aqui.
const ORDER = [
  "automacao-de-processos",
  "sistema-de-gestao-sob-medida",
  "atendimento-ia-whatsapp",
  "criacao-de-sites",
]

export type ClientCase = NonNullable<ServicePage["case"]> & {
  service: { name: string; slug: string }
}

export function getClientCases(): ClientCase[] {
  const withCase = servicePages.filter((p) => p.case)
  const rank = (slug: string) => {
    const i = ORDER.indexOf(slug)
    return i === -1 ? ORDER.length : i
  }
  return [...withCase]
    .sort((a, b) => rank(a.slug) - rank(b.slug))
    .map((p) => ({ ...p.case!, service: { name: p.name, slug: p.slug } }))
}

// Todas as empresas atendidas, citadas pelo nome na página Sobre e no
// llms.txt (autorizado pelo Hervesson). Dois logos da faixa da home ainda não
// foram identificados (1647454630554.jpg e 1659364837745.jpg): entram aqui
// quando tiverem nome.
export const servedCompanies = [
  "Arena Power Mix",
  "Blitz Saúde Ambiental",
  "Dr. Porto Advogado",
  "i9 Store",
  "Moura Gestão de Condomínios",
  "Netmotors",
  "Quallit",
  "Studio Gleice Pacheco",
  "Zig Zag Help",
]

// Clientes que ainda não têm caso escrito numa página de serviço.
export const otherClients: {
  name: string
  description: string
  logo?: string
}[] = [
  {
    name: "Quallit",
    description: "Aplicativos internos pra operação da empresa. É o cliente mais antigo da Trinc.",
    logo: "/img/clientes/logo-quallit.svg",
  },
]
