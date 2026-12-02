import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/Navbar'
import { Footer } from '@/components/sections/Footer'
import { ValueHero } from '@/components/organizer/ValueHero'
import { NightToday } from '@/components/organizer/NightToday'
import { Outcomes } from '@/components/organizer/Outcomes'
import { NightVideo } from '@/components/organizer/NightVideo'
import { NoChange } from '@/components/organizer/NoChange'
import { GetStarted } from '@/components/organizer/GetStarted'
import { DemoForm } from '@/components/organizer/DemoForm'
import { Faq } from '@/components/organizer/Faq'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
}

export default function OrganizerPage() {
  return (
    <main>
      <Navbar
        links={[
          { label: 'Como funciona', href: '#como-funciona' },
          { label: 'Perguntas', href: '#perguntas' },
        ]}
        action={{ label: 'Quero ver', href: '#contato' }}
      />
      <ValueHero />
      <NightToday />
      <Outcomes />
      <NightVideo />
      <NoChange />
      <GetStarted />
      <DemoForm />
      <Faq />
      <Footer />
    </main>
  )
}
