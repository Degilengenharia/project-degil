import '@fontsource-variable/archivo/wdth.css'
import './globals.css'
import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: 'Degil Engenharia | Vistorias de locação e laudos técnicos em Porto Alegre',
  description:
    'Vistorias de entrada e saída com fotos, vídeos e laudo em até 24h. Engenharia diagnóstica, inspeção predial e regularização com ART. Porto Alegre e região metropolitana.',
  openGraph: {
    title: 'Degil Engenharia',
    description:
      'Vistorias de locação com laudo em até 24h e laudos técnicos de engenharia em Porto Alegre e região.',
    url: SITE.url,
    siteName: 'Degil Engenharia',
    locale: 'pt_BR',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: SITE.url,
  telephone: '+55' + SITE.phone,
  email: SITE.email,
  areaServed: SITE.cities.map((c) => ({ '@type': 'City', name: `${c}, RS` })),
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-12:00'],
  sameAs: [SITE.facebook],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="flex min-h-screen flex-col pt-[72px]">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  )
}
