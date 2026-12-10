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
  alternates: { canonical: '/' },
  twitter: { card: 'summary_large_image' },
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
  '@id': `${SITE.url}/#empresa`,
  name: SITE.name,
  legalName: 'Degil Engenharia Ltda.',
  taxID: SITE.cnpj,
  url: SITE.url,
  logo: `${SITE.url}/apple-icon.png`,
  image: `${SITE.url}/opengraph-image.png`,
  description:
    'Vistorias de entrada e saída para locação com fotos, vídeos e laudo em até 24h. Engenharia diagnóstica, inspeção predial e regularização de imóveis com ART.',
  telephone: '+55' + SITE.phone,
  email: SITE.email,
  areaServed: SITE.cities.map((c) => ({ '@type': 'City', name: `${c}, RS` })),
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-12:00'],
  employee: {
    '@type': 'Person',
    name: SITE.engineer,
    jobTitle: 'Engenheiro civil, responsável técnico',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços',
    itemListElement: [
      'Vistoria de entrada e saída',
      'Engenharia diagnóstica',
      'Inspeção predial',
      'Regularização de residência e comércio',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
  sameAs: [SITE.facebook, SITE.googleProfile],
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
