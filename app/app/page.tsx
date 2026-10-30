import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Screens } from '@/components/sections/Screens'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { Download } from '@/components/sections/Download'
import { Footer } from '@/components/sections/Footer'

const title = 'Kizuno: eventos e ingressos com os amigos'
const description =
  'Encontre eventos perto de você, garanta seus ingressos e guarde tudo em um só lugar. Entre com QR e veja quais amigos vão.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/app' },
  openGraph: { title, description, url: '/app', type: 'website', locale: 'pt_BR' },
}

export default function ConsumerPage() {
  return (
    <main>
      <Navbar
        links={[{ label: 'Organiza festa?', href: '/' }]}
        action={{ label: 'Baixar o app', href: '#download' }}
      />
      <Hero />
      <Screens />
      <HowItWorks />
      <Download />
      <Footer />
    </main>
  )
}
