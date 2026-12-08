export const SITE = {
  name: "Degil Engenharia",
  phone: "51992646568",
  phoneLabel: "(51) 99264-6568",
  email: "engenharia.degil@gmail.com",
  cnpj: "53.643.285/0001-45",
  crea: "CREA SC1836293, com visto no CREA-RS",
  engineer: "André Vitor Padilha da Silva",
  scheduleUrl: "https://degil.sistemaspleno.com/vistorias/agendar",
  facebook: "https://www.facebook.com/degilengenharia",
  googleProfile: "https://www.google.com/maps?cid=9843548402035899223",
  cities: [
    "Porto Alegre",
    "Canoas",
    "Esteio",
    "Cachoeirinha",
    "Gravataí",
    "Alvorada",
    "Viamão",
  ],
  hours: "Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h.",
  url: "https://degil.com.br",
}

export function whatsapp(message?: string) {
  const base = `https://wa.me/55${SITE.phone}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
