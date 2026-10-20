import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Screens } from '@/components/sections/Screens'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { ForOrganizers } from '@/components/sections/ForOrganizers'
import { Download } from '@/components/sections/Download'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Screens />
      <HowItWorks />
      <ForOrganizers />
      <Download />
      <Footer />
    </main>
  )
}
