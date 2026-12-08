"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { AiOutlineMenu, AiOutlineClose, AiOutlineWhatsApp } from "react-icons/ai"

import logo from "@/assets/degil.png"
import { whatsapp } from "@/lib/site"

const links = [
  { href: "/#situacoes", label: "Qual é o seu caso" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#imobiliarias", label: "Para imobiliárias" },
  { href: "/#duvidas", label: "Dúvidas" },
]

export const Header = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed inset-x-0 top-0 z-30 bg-ink/95 backdrop-blur">
      <header className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-5">
        <Link href="/" aria-label="Degil Engenharia, página inicial" className="shrink-0">
          <Image src={logo} width={128} height={64} alt="Degil Engenharia" priority />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] text-white/80 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsapp("Olá! Vim pelo site da Degil e gostaria de um orçamento.")}
            target="_blank"
            rel="noopener"
            className="btn-signal hidden px-4 py-2 text-[15px] sm:inline-flex"
          >
            <AiOutlineWhatsApp size={20} aria-hidden /> Pedir orçamento
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="rounded p-2 text-white lg:hidden"
          >
            {open ? <AiOutlineClose size={26} /> : <AiOutlineMenu size={26} />}
          </button>
        </div>
      </header>

      {open && (
        <nav id="menu-mobile" className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" aria-label="Menu">
          <ul className="flex flex-col text-lg text-white">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-3">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={whatsapp("Olá! Vim pelo site da Degil e gostaria de um orçamento.")}
            target="_blank"
            rel="noopener"
            className="btn-signal mt-3 w-full"
          >
            <AiOutlineWhatsApp size={20} aria-hidden /> Pedir orçamento no WhatsApp
          </a>
        </nav>
      )}
    </div>
  )
}
