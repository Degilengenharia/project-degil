import Image from "next/image"
import Link from "next/link"
import { BsFacebook } from "react-icons/bs"
import { AiOutlineWhatsApp, AiOutlineMail } from "react-icons/ai"

import logo from "@/assets/degil.png"
import { SITE, whatsapp } from "@/lib/site"
import { servicePages } from "@/lib/services"

export const Footer = () => {
  return (
    <footer className="mt-auto bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Image src={logo} width={150} height={75} alt="Degil Engenharia" />
          <p className="mt-4 max-w-xs leading-relaxed">
            Vistorias de locação e laudos de engenharia em Porto Alegre e região metropolitana.
          </p>
        </div>

        <div>
          <h2 className="font-semibold text-white">Contato</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={whatsapp()} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white">
                <AiOutlineWhatsApp aria-hidden /> {SITE.phoneLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-white">
                <AiOutlineMail aria-hidden /> {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.facebook} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white">
                <BsFacebook aria-hidden /> facebook.com/degilengenharia
              </a>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed">{SITE.hours}</p>
        </div>

        <div>
          <h2 className="font-semibold text-white">Serviços</h2>
          <ul className="mt-3 space-y-2">
            {servicePages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="hover:text-white">
                  {p.title.replace(/ em Porto Alegre.*$/, "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white">Onde atendemos</h2>
          <p className="mt-3 leading-relaxed">{SITE.cities.join(", ")}.</p>
          <p className="mt-4 text-sm leading-relaxed">
            Responsável técnico: {SITE.engineer}, engenheiro civil, {SITE.crea}.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-sm text-white/60">
          <p>Degil Engenharia Ltda. CNPJ {SITE.cnpj}</p>
          <Link href="/privacy-policy" className="underline hover:text-white">
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}
