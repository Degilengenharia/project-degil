import { SITE, whatsapp } from "@/lib/site"

export type CatalogItem = {
  id: string
  title: string
  tag: string
  lead: string
  points: { text: string; href?: string }[]
  page?: string
  cta: { label: string; href: string; schedule?: boolean }
}

// Lista única de serviços: alimenta a página inicial, o rodapé e os dados para o Google.
export const catalog: CatalogItem[] = [
  {
    id: "vistoria",
    title: "Vistorias de imóvel",
    tag: "Laudo em até 24h na locação",
    lead: "O registro completo do estado do imóvel, para o aluguel começar e terminar sem discussão e para receber o apartamento novo sem defeito.",
    points: [
      { text: "Vistoria de locação: entrada, saída e revistoria, com fotos e vídeos de todos os ambientes", href: "/vistoria-de-locacao" },
      { text: "Teste de portas, janelas, armários e dos itens elétricos e hidráulicos" },
      { text: "Saída comparada com a vistoria de entrada" },
      { text: "Vistoria de apartamento novo, na entrega das chaves pela construtora", href: "/vistoria-de-apartamento-novo" },
    ],
    cta: { label: "Agendar vistoria", href: SITE.scheduleUrl, schedule: true },
  },
  {
    id: "diagnostica",
    title: "Engenharia diagnóstica",
    tag: "Com ART",
    lead: "Para quando algo não vai bem no imóvel e você precisa saber por quê, o quanto é grave e como resolver.",
    points: [
      { text: "Infiltração, umidade e mofo", href: "/laudo-de-infiltracao" },
      { text: "Rachaduras, fissuras e problemas na estrutura", href: "/engenharia-diagnostica" },
      { text: "Defeitos de construção e discussões com construtora, condomínio ou vizinho" },
      { text: "Laudo cautelar de vizinhança, antes de uma obra ao lado" },
      { text: "Laudo aceito em acordos, seguros e processos" },
    ],
    cta: { label: "Descrever meu problema", href: whatsapp("Olá! Vim pelo site e preciso de um laudo de engenharia diagnóstica. Vou mandar fotos, vídeos e contar o que está acontecendo.") },
  },
  {
    id: "condominios",
    title: "Condomínios e reformas",
    tag: "Com ART",
    lead: "O que a lei, os Bombeiros e o síndico exigem do prédio e de quem vai reformar o apartamento.",
    points: [
      { text: "Inspeção predial conforme a NBR 16747 e laudo de marquise e sacada", href: "/inspecao-predial" },
      { text: "PPCI e renovação do alvará dos Bombeiros", href: "/ppci" },
      { text: "ART e plano de reforma de apartamento (NBR 16280)", href: "/art-de-reforma" },
    ],
    cta: { label: "Pedir proposta", href: whatsapp("Olá! Vim pelo site e gostaria de uma proposta para o condomínio ou para uma reforma.") },
  },
  {
    id: "regularizacao",
    title: "Regularização e avaliação de imóvel",
    tag: "Com ART",
    lead: "Imóvel em dia com a prefeitura e com valor comprovado pode ser vendido, financiado e inventariado sem trava.",
    points: [
      { text: "Aprovação da obra, habite-se e averbação na matrícula", href: "/regularizacao-de-imovel" },
      { text: "Desdobro, unificação de lotes e documentação para comércios" },
      { text: "Avaliação de imóvel para inventário, partilha ou venda (NBR 14653)", href: "/avaliacao-de-imovel" },
    ],
    cta: { label: "Consultar meu imóvel", href: whatsapp("Olá! Vim pelo site e quero regularizar ou avaliar um imóvel.") },
  },
]

export function catalogHref(item: CatalogItem) {
  return item.page ? `/${item.page}` : `/#${item.id}`
}
