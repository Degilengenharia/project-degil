import { Header } from "@/components/Header"
import { InspectionSheet } from "@/components/home/InspectionSheet"
import { SITE, whatsapp } from "@/lib/site"
import { AiOutlineWhatsApp, AiFillStar } from "react-icons/ai"
import { BsCalendarCheck, BsArrowUpRight } from "react-icons/bs"

const situations = [
  {
    group: "Vai alugar ou devolver um imóvel",
    items: [
      { q: "O inquilino vai entrar no imóvel", a: "Vistoria de entrada com fotos, vídeos e testes" },
      { q: "O contrato acabou e o inquilino vai sair", a: "Vistoria de saída comparada item a item com a entrada" },
      { q: "O inquilino discordou da vistoria", a: "Revistoria dos pontos contestados" },
    ],
  },
  {
    group: "Apareceu um problema no imóvel",
    items: [
      { q: "Infiltração, mofo ou umidade", a: "Laudo que encontra a origem e indica o conserto" },
      { q: "Rachaduras ou fissuras", a: "Avaliação da causa e da gravidade" },
      { q: "Problema com construtora, condomínio ou vizinho", a: "Prova técnica para negociar com segurança" },
      { q: "O caso já virou processo", a: "Laudo técnico para instruir a ação" },
    ],
  },
  {
    group: "Vai comprar, vender ou regularizar",
    items: [
      { q: "Vai comprar um imóvel", a: "Inspeção antes de fechar negócio" },
      { q: "Construiu ou ampliou sem aprovação", a: "Regularização da obra na prefeitura" },
      { q: "Vai vender, financiar ou fazer inventário", a: "Construção averbada na matrícula" },
      { q: "O condomínio precisa planejar a manutenção", a: "Inspeção predial conforme a NBR 16747" },
    ],
  },
]

const services = [
  {
    id: "vistoria",
    title: "Vistoria de entrada e saída",
    tag: "Laudo em até 24h",
    lead: "O registro completo do estado do imóvel, para o contrato começar e terminar sem discussão.",
    points: [
      "Fotos e vídeos de todos os ambientes",
      "Teste de portas, janelas, armários e dos itens elétricos e hidráulicos",
      "Áreas externas, portões, motores, piscinas e banheiras",
      "Saída comparada com a vistoria de entrada",
      "Valor calculado pela metragem, pela mobília e pela área externa",
    ],
    cta: { label: "Agendar vistoria", href: SITE.scheduleUrl, schedule: true },
  },
  {
    id: "diagnostica",
    title: "Engenharia diagnóstica",
    tag: "Com ART",
    lead: "Para quando algo não vai bem no imóvel e você precisa saber por quê, o quanto é grave e como resolver.",
    points: [
      "Inspeção no local, com medições e instrumentos",
      "Causa, gravidade e solução recomendada para cada problema",
      "Base nas normas da ABNT",
      "Laudo assinado por engenheiro civil, aceito em acordos, seguros e processos",
    ],
    cta: { label: "Descrever meu problema", href: whatsapp("Olá! Vim pelo site e preciso de um laudo de engenharia diagnóstica. O problema é: "), schedule: false },
  },
  {
    id: "inspecao",
    title: "Inspeção predial",
    tag: "NBR 16747, com ART",
    lead: "Um retrato técnico do prédio para o síndico decidir onde investir primeiro.",
    points: [
      "Fachada, cobertura, estrutura e instalações avaliadas",
      "Anomalias classificadas por prioridade",
      "Plano de ação para levar à assembleia",
    ],
    cta: { label: "Pedir proposta para o condomínio", href: whatsapp("Olá! Vim pelo site e gostaria de uma proposta de inspeção predial para um condomínio."), schedule: false },
  },
  {
    id: "regularizacao",
    title: "Regularização de residência e comércio",
    tag: "Com ART",
    lead: "Imóvel em dia com a prefeitura vale mais, pode ser financiado e não trava venda nem inventário.",
    points: [
      "Análise da situação do imóvel na prefeitura e no registro",
      "Levantamento, projeto e aprovação da obra",
      "Habite-se e averbação da construção na matrícula",
      "Desdobro, unificação de lotes e documentação para comércios",
    ],
    cta: { label: "Consultar meu imóvel", href: whatsapp("Olá! Vim pelo site e quero regularizar um imóvel."), schedule: false },
  },
]

const steps = [
  { t: "Agende on-line", d: "Escolha o tipo de vistoria, informe a metragem e a mobília. Só aparecem horários livres na agenda real." },
  { t: "Vistoria no horário marcado", d: "O vistoriador vai ao imóvel com checklist completo, ambiente por ambiente." },
  { t: "Laudo em até 24h", d: "Fotos, vídeos e assinatura digital, tudo pelo sistema." },
  { t: "Contestação pelo link", d: "O inquilino aponta divergências direto no laudo, e a resposta fica registrada." },
]

const audiences = [
  { t: "Imobiliárias e corretores", d: "Vistorias de entrada, saída e revistoria com agenda on-line." },
  { t: "Proprietários e investidores", d: "Vistoria, laudo antes da compra e regularização." },
  { t: "Síndicos e administradoras", d: "Inspeção predial e laudos de patologias do prédio." },
  { t: "Comércios", d: "Regularização e documentação do ponto." },
  { t: "Advogados", d: "Laudo técnico para acordos e processos." },
]

const faq = [
  {
    q: "Quanto custa uma vistoria?",
    a: "Depende da metragem, da mobília e de ter área externa. Mande esses dados no WhatsApp e respondemos com o valor na hora.",
  },
  {
    q: "A primeira conversa tem custo?",
    a: "Não. Mande fotos, vídeos e um relato do caso pelo WhatsApp: a primeira análise é gratuita e sem compromisso. Com esse material, dizemos qual serviço resolve e quanto custa.",
  },
  {
    q: "Em quanto tempo recebo o laudo?",
    a: "O laudo de vistoria fica pronto em até 24 horas. Nos laudos técnicos e na inspeção predial, o prazo é combinado conforme o tamanho do caso.",
  },
  {
    q: "Alguém precisa acompanhar a vistoria?",
    a: "Não é obrigatório. Basta combinar o acesso às chaves. Se alguém for acompanhar, informe o nome e o telefone no agendamento.",
  },
  {
    q: "Todos os serviços têm ART?",
    a: "Os laudos de engenharia diagnóstica, a inspeção predial e a regularização são feitos com ART. A vistoria de locação é o registro do estado do imóvel para o contrato e não leva ART.",
  },
  {
    q: "Quais cidades vocês atendem?",
    a: `${SITE.cities.join(", ")}. Para outras cidades, consulte pelo WhatsApp.`,
  },
  {
    q: "Como o inquilino contesta a vistoria?",
    a: "Pelo link do próprio laudo, dentro do prazo do contrato. Analisamos cada ponto e registramos a resposta.",
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />

      <main>
        {/* Topo */}
        <section className="hero-bg text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
            <div>
              <h1 className="display text-[2.75rem] text-white sm:text-6xl lg:text-[4.25rem]">
                Vistorias de locação e laudos de engenharia em Porto Alegre
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                Cada vistoria registra fotos e vídeos de todos os ambientes e testa os itens elétricos e hidráulicos. O laudo chega em até 24 horas. Quando o problema é na construção, a engenharia diagnóstica encontra a causa e indica a solução.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={SITE.scheduleUrl} target="_blank" rel="noopener" className="btn-signal">
                  <BsCalendarCheck aria-hidden /> Agendar vistoria
                </a>
                <a
                  href={whatsapp("Olá! Vim pelo site da Degil e gostaria de um orçamento.")}
                  target="_blank"
                  rel="noopener"
                  className="btn-light"
                >
                  <AiOutlineWhatsApp size={20} aria-hidden /> Falar no WhatsApp
                </a>
              </div>
              <p className="mt-4 text-white/75">Mande fotos, vídeos e um relato pelo WhatsApp: a primeira análise do seu caso é gratuita e sem compromisso.</p>
              <a
                href={SITE.googleProfile}
                target="_blank"
                rel="noopener"
                className="mt-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
              >
                <span className="flex text-signal" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => <AiFillStar key={i} />)}
                </span>
                Nota 5,0 no Google
              </a>
            </div>

            <InspectionSheet />
          </div>
        </section>

        {/* Situações */}
        <section id="situacoes" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="display text-4xl text-navy sm:text-5xl">Qual é o seu caso?</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-steel">
              Você não precisa saber o nome do serviço. Escolha a situação mais parecida com a sua e fale direto com a gente.
            </p>

            <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {situations.map((g) => (
                <div key={g.group}>
                  <h3 className="condensed border-b-2 border-navy pb-3 text-xl font-bold text-navy">{g.group}</h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s.q} className="border-b border-line">
                        <a
                          href={whatsapp(`Olá! Vim pelo site da Degil. Minha situação: ${s.q.toLowerCase()}.`)}
                          target="_blank"
                          rel="noopener"
                          className="group flex items-start justify-between gap-4 py-4"
                        >
                          <span>
                            <span className="block font-semibold text-ink group-hover:text-navy">{s.q}</span>
                            <span className="mt-1 block text-[15px] leading-snug text-steel">{s.a}</span>
                          </span>
                          <BsArrowUpRight className="mt-1 shrink-0 text-signal-dark transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="display text-4xl text-navy sm:text-5xl">Serviços</h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {services.map((s) => (
                <article key={s.id} id={s.id} className="grid gap-6 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
                  <div>
                    <p className="inline-block rounded-sm bg-navy px-2.5 py-1 text-sm font-semibold text-white">{s.tag}</p>
                    <h3 className="display mt-4 text-3xl text-ink sm:text-[2.5rem]">{s.title}</h3>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-steel">{s.lead}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-6">
                    <ul className="space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-3 leading-relaxed">
                          <span className="mt-[0.6em] h-2 w-2 shrink-0 bg-signal" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <a href={s.cta.href} target="_blank" rel="noopener" className="btn-ghost self-start">
                      {s.cta.schedule ? <BsCalendarCheck aria-hidden /> : <AiOutlineWhatsApp size={20} aria-hidden />}
                      {s.cta.label}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Imobiliárias */}
        <section id="imobiliarias" className="bg-navy text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <h2 className="display text-4xl sm:text-5xl">Para imobiliárias</h2>
                <p className="mt-5 text-lg leading-relaxed text-white/80">
                  A sua equipe agenda sozinha, acompanha cada vistoria pelo sistema e recebe o laudo pronto para enviar ao inquilino.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={SITE.scheduleUrl} target="_blank" rel="noopener" className="btn-signal">
                    <BsCalendarCheck aria-hidden /> Agendar vistoria
                  </a>
                  <a
                    href={whatsapp("Olá! Sou de uma imobiliária e gostaria de conhecer o atendimento da Degil.")}
                    target="_blank"
                    rel="noopener"
                    className="btn-light"
                  >
                    Conhecer o atendimento
                  </a>
                </div>
              </div>
              <ol className="grid gap-px overflow-hidden rounded-md bg-white/20 sm:grid-cols-2">
                {steps.map((s, i) => (
                  <li key={s.t} className="bg-navy p-6">
                    <span className="display block text-5xl text-signal">{i + 1}</span>
                    <h3 className="mt-3 text-xl font-semibold">{s.t}</h3>
                    <p className="mt-2 leading-relaxed text-white/75">{s.d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Para quem + quem assina */}
        <section className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 lg:grid-cols-2">
            <div>
              <h2 className="display text-4xl text-navy sm:text-5xl">Para quem trabalhamos</h2>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                {audiences.map((a) => (
                  <div key={a.t} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                    <dt className="font-semibold text-ink">{a.t}</dt>
                    <dd className="text-steel">{a.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:pl-6">
              <h2 className="display text-4xl text-navy sm:text-5xl">Quem assina</h2>
              <p className="mt-8 text-lg leading-relaxed">
                Os laudos técnicos da Degil são assinados por {SITE.engineer}, engenheiro civil, {SITE.crea}. Cada conclusão vem com a causa, a gravidade e o que fazer, em linguagem que o cliente entende.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-steel">
                As vistorias de locação são feitas pela equipe de vistoriadores da Degil, com o mesmo padrão de checklist, fotos e vídeos em todos os imóveis.
              </p>
            </div>
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="border-t border-line">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <h2 className="display text-4xl text-navy sm:text-5xl">Dúvidas frequentes</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink">
                    {f.q}
                    <span className="text-2xl leading-none text-signal-dark transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-steel">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="relative overflow-hidden bg-ink text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&w=1800"
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" aria-hidden />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-24 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="display text-4xl sm:text-5xl">Não achou o seu caso?</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Mande fotos, vídeos e um relato do que está acontecendo. A primeira análise é gratuita e sem compromisso: dizemos se é caso de vistoria, de laudo ou de outro profissional.
              </p>
            </div>
            <a
              href={whatsapp("Olá! Vim pelo site da Degil. Meu caso é: ")}
              target="_blank"
              rel="noopener"
              className="btn-signal shrink-0 px-7 py-4 text-lg"
            >
              <AiOutlineWhatsApp size={22} aria-hidden /> Contar meu caso
            </a>
          </div>
        </section>
      </main>

      <a
        href={whatsapp("Olá! Vim pelo site da Degil.")}
        target="_blank"
        rel="noopener"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg sm:hidden"
      >
        <AiOutlineWhatsApp size={30} aria-hidden />
      </a>
    </>
  )
}
