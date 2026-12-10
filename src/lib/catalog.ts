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
    title: "Vistoria de locação",
    tag: "Laudo em até 24h",
    lead: "Entrada, saída e revistoria. O registro completo do estado do imóvel, para o contrato começar e terminar sem discussão.",
    points: [
      { text: "Fotos e vídeos de todos os ambientes" },
      { text: "Teste de portas, janelas, armários e dos itens elétricos e hidráulicos" },
      { text: "Áreas externas, portões, motores, piscinas e banheiras" },
      { text: "Saída comparada com a vistoria de entrada" },
      { text: "Valor calculado pela metragem, pela mobília e pela área externa" },
    ],
    cta: { label: "Agendar vistoria", href: SITE.scheduleUrl, schedule: true },
  },
  {
    id: "apartamento-novo",
    title: "Vistoria de apartamento novo",
    tag: "Entrega das chaves",
    lead: "Antes de assinar o recebimento, um engenheiro civil percorre o imóvel com você e registra o que a construtora precisa corrigir.",
    points: [
      { text: "Pisos, paredes, tetos, portas e janelas conferidos" },
      { text: "Tomadas, quadro de luz e parte hidráulica testados" },
      { text: "Conferência com o memorial descritivo" },
      { text: "Relatório com fotos de cada pendência" },
    ],
    page: "vistoria-de-apartamento-novo",
    cta: { label: "Agendar vistoria de entrega", href: whatsapp("Olá! Vim pelo site e vou receber um apartamento novo. Quero uma vistoria de entrega das chaves.") },
  },
  {
    id: "diagnostica",
    title: "Engenharia diagnóstica",
    tag: "Com ART",
    lead: "Para quando algo não vai bem no imóvel e você precisa saber por quê, o quanto é grave e como resolver.",
    points: [
      { text: "Infiltração, umidade e mofo", href: "/laudo-de-infiltracao" },
      { text: "Rachaduras, fissuras e problemas na estrutura" },
      { text: "Defeitos de construção e discussões com construtora, condomínio ou vizinho" },
      { text: "Laudo cautelar de vizinhança, antes de uma obra ao lado" },
      { text: "Laudo assinado por engenheiro civil, aceito em acordos, seguros e processos" },
    ],
    cta: { label: "Descrever meu problema", href: whatsapp("Olá! Vim pelo site e preciso de um laudo de engenharia diagnóstica. Vou mandar fotos, vídeos e contar o que está acontecendo.") },
  },
  {
    id: "inspecao",
    title: "Inspeção predial",
    tag: "Com ART",
    lead: "Um retrato técnico do prédio para o síndico cumprir a lei de Porto Alegre e decidir onde investir primeiro.",
    points: [
      { text: "Fachada, cobertura, estrutura e instalações avaliadas, conforme a NBR 16747" },
      { text: "Anomalias classificadas por prioridade" },
      { text: "Plano de ação para levar à assembleia" },
      { text: "Laudo de marquise e sacada exigido pela prefeitura" },
    ],
    cta: { label: "Pedir proposta para o condomínio", href: whatsapp("Olá! Vim pelo site e gostaria de uma proposta de inspeção predial para um condomínio.") },
  },
  {
    id: "regularizacao",
    title: "Regularização de imóvel",
    tag: "Com ART",
    lead: "Imóvel em dia com a prefeitura vale mais, pode ser financiado e não trava venda nem inventário.",
    points: [
      { text: "Análise da situação do imóvel na prefeitura e no registro" },
      { text: "Levantamento, projeto e aprovação da obra" },
      { text: "Habite-se e averbação da construção na matrícula" },
      { text: "Desdobro, unificação de lotes e documentação para comércios" },
    ],
    page: "regularizacao-de-imovel",
    cta: { label: "Consultar meu imóvel", href: whatsapp("Olá! Vim pelo site e quero regularizar um imóvel.") },
  },
  {
    id: "reforma",
    title: "ART e plano de reforma",
    tag: "NBR 16280",
    lead: "O documento que o síndico pede antes de qualquer reforma no apartamento.",
    points: [
      { text: "Visita ao apartamento para entender a obra" },
      { text: "Plano de reforma conforme a NBR 16280" },
      { text: "ART do engenheiro responsável" },
    ],
    page: "art-de-reforma",
    cta: { label: "Pedir ART da reforma", href: whatsapp("Olá! Vim pelo site e preciso de ART e plano de reforma para o meu apartamento.") },
  },
  {
    id: "ppci",
    title: "PPCI",
    tag: "Corpo de Bombeiros",
    lead: "Plano de prevenção e proteção contra incêndio, para aprovar ou renovar o alvará do prédio ou do comércio.",
    points: [
      { text: "Análise da edificação e do que os Bombeiros exigem" },
      { text: "Elaboração do PPCI" },
      { text: "Acompanhamento da aprovação e da renovação do alvará" },
      { text: "ART do engenheiro responsável" },
    ],
    cta: { label: "Consultar meu PPCI", href: whatsapp("Olá! Vim pelo site e preciso de PPCI.") },
  },
  {
    id: "avaliacao",
    title: "Avaliação de imóvel",
    tag: "Com ART",
    lead: "O valor de mercado do imóvel em um laudo técnico, para inventário, partilha, venda ou garantia.",
    points: [
      { text: "Vistoria do imóvel" },
      { text: "Pesquisa de imóveis comparáveis na região" },
      { text: "Laudo de avaliação conforme a NBR 14653" },
    ],
    cta: { label: "Pedir avaliação", href: whatsapp("Olá! Vim pelo site e preciso de uma avaliação de imóvel.") },
  },
]

export function catalogHref(item: CatalogItem) {
  return item.page ? `/${item.page}` : `/#${item.id}`
}
