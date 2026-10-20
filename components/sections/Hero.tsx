import Image from 'next/image'
import { StoreBadges } from '@/components/ui/StoreBadges'
import friendsScreen from '@/assets/screens/friends.png'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 pb-24 pt-32 text-white sm:pt-40">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(198,187,169,0.12),transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            Começando por Pelotas
          </span>

          <h1 className="font-[family-name:var(--font-archivo-black)] text-4xl leading-tight tracking-tight sm:text-5xl xl:text-6xl">
            Ache o rolê. Garanta o ingresso.{' '}
            <span className="text-gold">Vá com os amigos.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400">
            Descubra o que está rolando perto de você, compre ingressos em segundos e veja
            quem da sua turma vai. Na porta, é só mostrar o QR.
          </p>

          <StoreBadges className="mt-10" />
        </div>

        <div className="relative isolate mx-auto w-full max-w-sm">
          <Image
            src={friendsScreen}
            alt="Feed do Kizuno mostrando eventos e quais amigos vão a cada um"
            sizes="(min-width: 1024px) 384px, 90vw"
            placeholder="blur"
            fetchPriority="high"
            loading="eager"
            className="rounded-3xl"
          />
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-gold/5 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
