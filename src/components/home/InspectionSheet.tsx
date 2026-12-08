const px = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=480&h=360&fit=crop`

// Fotos do Pexels (licença livre para uso comercial, sem necessidade de crédito)
const photos = [
  { src: px("2030037"), alt: "Sala de estar ampla com sofá e janelas grandes", label: "Foto 14" },
  { src: px("6077368"), alt: "Sala com poltronas brancas e janelas", label: "Foto 15" },
  { src: px("11296142"), alt: "Sala de estar com sofá bege", label: "Vídeo 3", video: true },
]

const rows = [
  { item: "Porta de madeira", state: "Bom estado", note: "Fechadura e trinco testados" },
  { item: "Piso laminado", state: "Bom estado", note: "Sem riscos ou manchas" },
  { item: "Tomadas", state: "Funciona em parte", note: "1 de 3 sem energia", warn: true },
  { item: "Janela de alumínio", state: "Regular", note: "Trinco com folga", warn: true },
  { item: "Luminária", state: "Funcionando", note: "2 lâmpadas acesas" },
]

export const InspectionSheet = () => (
  <figure className="relative mx-auto w-full max-w-[30rem]" aria-label="Exemplo de laudo de vistoria da Degil">
    <div className="sheet rounded-md border border-line bg-white p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-7">
      <div className="flex items-start justify-between gap-4 border-b-2 border-navy pb-4">
        <div>
          <p className="condensed text-xl font-bold text-navy">Laudo de vistoria de entrada</p>
          <p className="mt-1 text-sm text-steel">Apartamento, 62 m², semimobiliado</p>
        </div>
        <p className="shrink-0 text-right text-sm text-steel">
          Ambiente 2 de 7
          <span className="block font-semibold text-ink">Sala de estar</span>
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {photos.map((p) => (
          <div key={p.label} className="relative aspect-[4/3] overflow-hidden rounded-sm bg-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading="eager" className="h-full w-full object-cover" />
            <span className="absolute bottom-1 left-1 rounded-sm bg-ink/75 px-1.5 py-0.5 text-[11px] text-white">
              {p.video && <span aria-hidden>▶ </span>}
              {p.label}
            </span>
          </div>
        ))}
      </div>

      <table className="mt-4 w-full text-left text-[13px] sm:text-sm">
        <caption className="sr-only">Itens vistoriados na sala de estar</caption>
        <thead>
          <tr className="text-steel">
            <th scope="col" className="pb-2 font-medium">Item</th>
            <th scope="col" className="pb-2 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-line align-top">
              <td className="py-2 pr-3 font-semibold text-ink">{r.item}</td>
              <td className="py-2">
                <span className={r.warn ? "font-semibold text-signal-dark" : "font-semibold text-navy"}>{r.state}</span>
                <span className="block text-steel">{r.note}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-4 border-t border-line pt-3 text-sm text-steel">64 fotos e 9 vídeos neste laudo</p>
    </div>

    <div className="stamp absolute -bottom-7 -right-3 rounded-md border-[3px] border-signal bg-white px-4 py-2 text-center text-signal-dark sm:-right-6">
      <span className="display block text-3xl">24h</span>
      <span className="block text-xs font-semibold">laudo entregue</span>
    </div>
  </figure>
)
