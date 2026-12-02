import { DemoCta } from './DemoCta'
import { TrackedVideo } from './TrackedVideo'

export function ValueHero() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 pb-20 pt-28 text-white sm:pb-24 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(198,187,169,0.12),transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="mb-5 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            Para pub, bar e casa com evento
          </span>

          <h1 className="font-[family-name:var(--font-archivo-black)] text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl">
            Venda mais na <span className="text-gold">mesma noite.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-300">
            O cliente pede o bar pelo celular e não desiste da fila, a porta anda sem lista e quem veio
            volta na próxima.
          </p>
          <p className="mt-3 max-w-lg text-lg font-semibold text-white">
            Sem mensalidade: você só paga quando vende.
          </p>

          <div className="mt-9 flex flex-col items-start gap-3">
            <DemoCta origin="topo" className="w-full sm:w-auto" />
            <span className="text-sm text-gray-500">Uma conversa de 15 minutos pelo WhatsApp.</span>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-[17rem] sm:max-w-[19rem]">
          <div className="rounded-[2.5rem] border border-gold/20 bg-ink-muted p-2.5 shadow-2xl shadow-black">
            <TrackedVideo
              name="vertical"
              poster="/videos/kizuno-reel-poster.jpg"
              src="/videos/kizuno-reel.mp4"
              width={720}
              height={1280}
              label="Vídeo de 80 segundos: uma noite numa casa com o Kizuno"
              className="aspect-[9/16] w-full rounded-[2rem] bg-ink object-cover"
            />
          </div>
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-gold/5 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
