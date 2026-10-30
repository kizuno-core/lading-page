import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/Navbar'
import { Footer } from '@/components/sections/Footer'
import { OrganizerHero } from '@/components/organizer/OrganizerHero'
import { Pain } from '@/components/organizer/Pain'
import { NightVideo } from '@/components/organizer/NightVideo'
import { Features } from '@/components/organizer/Features'
import { ExampleResult } from '@/components/organizer/ExampleResult'
import { GetStarted } from '@/components/organizer/GetStarted'
import { INSTAGRAM_DIRECT_URL } from '@/lib/links'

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
          { label: 'Vai curtir a festa?', href: '/app' },
        ]}
        action={{ label: 'Chamar no direct', href: INSTAGRAM_DIRECT_URL }}
      />
      <OrganizerHero />
      <Pain />
      <NightVideo />
      <Features />
      <ExampleResult />
      <GetStarted />
      <Footer />
    </main>
  )
}
