const rows = [
  { item: "Porta de madeira", state: "Bom estado", note: "Fechadura e trinco testados" },
  { item: "Piso laminado", state: "Bom estado", note: "Sem riscos ou manchas" },
  { item: "Tomadas", state: "Funciona em parte", note: "1 de 3 sem energia", warn: true },
  { item: "Janela de alumínio", state: "Regular", note: "Trinco com folga", warn: true },
  { item: "Luminária", state: "Funcionando", note: "2 lâmpadas acesas" },
]

export const InspectionSheet = () => (
  <figure className="relative mx-auto w-full max-w-[30rem]" aria-label="Exemplo de laudo de vistoria da Degil">
    <div className="sheet rounded-md border border-line bg-white p-6 shadow-[0_24px_48px_-20px_rgba(6,43,66,0.35)] sm:p-7">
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

      <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden>
        {["Foto 14", "Foto 15", "Vídeo 3"].map((l) => (
          <div key={l} className="drafting flex aspect-[4/3] items-end rounded-sm border border-line p-1.5 text-[11px] text-steel">
            {l}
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

    <div className="stamp absolute -bottom-7 -right-3 rounded-md border-[3px] border-signal bg-white/90 px-4 py-2 text-center text-signal-dark sm:-right-6">
      <span className="display block text-3xl">24h</span>
      <span className="block text-xs font-semibold">laudo entregue</span>
    </div>
  </figure>
)
