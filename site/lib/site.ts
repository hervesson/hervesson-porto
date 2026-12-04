// Dados de contato e identidade usados em todo o site.
export const site = {
  // URL canônica de produção. Serve de metadataBase (URLs absolutas em OG/
  // Twitter), do sitemap e do robots. Sem isso as imagens de OG saem
  // relativas e os crawlers não conseguem resolver.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.trinctecnologies.com.br",
  name: "Hervesson Porto",
  jobTitle: "Especialista em TI e IA aplicada a negócios",
  tagline: "Tecnologia · Estratégia · Resultados",
  description:
    "Trinc Tecnologies, de Hervesson Porto: sistemas sob medida, CRM, atendimento com IA no WhatsApp, sites e tráfego pago pra empresas de São Luís que querem sair da planilha.",
  // A empresa por trás da marca pessoal. Precisa estar declarada no título, nos
  // dados estruturados e no llms.txt: sem isso, a busca por "Trinc Tecnologies"
  // caía na página de Termos e a IA do Google citava o Serasa como fonte.
  company: {
    name: "Trinc Tecnologies",
    alternateNames: ["Trinc", "Trinc American Tecnologies"],
    foundingDate: "2021-12-10",
    city: "São Luís",
    region: "MA",
    country: "BR",
    logo: "/img/logo-light.png",
  },
  whatsappUrl:
    "https://wa.me/5598988958835?text=Oi%2C%20Hervesson!%20Quero%20fazer%20o%20diagn%C3%B3stico%20gratuito.",
  email: "hervessonporto@trinctecnologies.com.br",
  instagram: "https://instagram.com/hervessongporto",
  instagramHandle: "@hervessongporto",
  // Endereço completo do perfil do LinkedIn. Vazio = não aparece no site nem
  // nos dados estruturados. Preencher só com o endereço confirmado.
  linkedin: "https://www.linkedin.com/in/hervesson-porto-42023979",
  // Telefone em formato E.164, usado no JSON-LD (schema.org espera assim).
  phone: "+5598988958835",
  // Perfil da Trinc no Google (Maps e Busca). Entra no sameAs da empresa pra o
  // Google ligar o site ao perfil: sem isso, a busca por "Trinc Tecnologies"
  // era corrigida pra "Trinca Technologies", outra empresa.
  googleBusinessProfile: "https://www.google.com/maps?cid=13750123712786503118",
  // Área de atuação declarada nos dados estruturados. As quatro cidades da Ilha
  // batem com a área do perfil no Google. Maranhão e Brasil ficam porque há
  // cliente atendido à distância (a Zig Zag, no Rio).
  areaServed: [
    "São Luís",
    "São José de Ribamar",
    "Paço do Lumiar",
    "Raposa",
    "Maranhão",
    "Brasil",
  ],
}
