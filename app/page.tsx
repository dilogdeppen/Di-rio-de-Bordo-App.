import DiarioDeBordoApp from '@/components/DiarioDeBordo'

export const metadata = {
  title: 'DEPPEN - Diário de Bordo VTR',
  description: 'Sistema de logística inteligente para frota de veículos operacionais',
  viewport: 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no',
}

export default function Home() {
  return (
    <main>
      <DiarioDeBordoApp />
    </main>
  )
}
