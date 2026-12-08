import type { Metadata } from "next"
import { Header } from "@/components/Header"
import { MainComponent } from "@/components/MainComponent"
import { SITE } from "@/lib/site"

export const metadata: Metadata = { title: "Política de privacidade | Degil Engenharia" }

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <MainComponent className="max-w-3xl">
        <h1 className="display text-4xl text-navy sm:text-5xl">Política de privacidade</h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-steel">
          <p>
            Este site é da Degil Engenharia Ltda., CNPJ {SITE.cnpj}. Ele não tem cadastro nem formulário e não pede dados pessoais.
          </p>
          <p>
            Como em qualquer site, o servidor de hospedagem registra dados técnicos de acesso, como endereço IP, navegador e horário, para segurança e funcionamento. Não usamos esses dados para identificar visitantes.
          </p>
          <p>
            Quando você fala com a gente pelo WhatsApp, por e-mail ou pelo agendamento on-line, usamos o que você enviar só para atender o seu pedido, como orçamento, agendamento e emissão do laudo.
          </p>
          <p>
            Para pedir acesso, correção ou exclusão dos seus dados, escreva para {SITE.email} ou chame no WhatsApp {SITE.phoneLabel}.
          </p>
        </div>
      </MainComponent>
    </>
  )
}
