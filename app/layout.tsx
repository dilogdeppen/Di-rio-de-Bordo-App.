import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DEPPEN - Diário de Bordo',
  description: 'Sistema de Diário de Bordo para veículos operacionais da SESP PR',
  generator: 'Next.js',
  applicationName: 'Diário de Bordo DEPPEN',
  keywords: ['DEPPEN', 'Diário', 'Bordo', 'Logística', 'SESP', 'PR'],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://diario-bordo.vercel.app',
    title: 'DEPPEN - Diário de Bordo VTR',
    description: 'Sistema de logística inteligente para frota',
  },
  formatDetection: {
    telephone: false,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body />
      {children}
    </html>
  )
}
