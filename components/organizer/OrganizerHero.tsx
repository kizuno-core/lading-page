import { CtaButtons } from './CtaButtons'

export function OrganizerHero() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 pb-24 pt-32 text-white sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(198,187,169,0.12),transparent)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="mb-6 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
            Para quem organiza festa em Pelotas
          </span>

          <h1 className="font-[family-name:var(--font-archivo-black)] text-4xl leading-tight tracking-tight sm:text-5xl xl:text-6xl">
            O seu público <span className="text-gold">é seu.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400">
            Quem compra com você vira a sua comunidade, e o convite da próxima festa sai com um
            clique. Ingresso, bar pelo app e promoter, tudo num lugar só.
          </p>

          <CtaButtons className="mt-10" />
        </div>

        <div className="relative isolate mx-auto w-full max-w-[19rem]">
          <div className="rounded-[2.5rem] border border-gold/20 bg-ink-muted p-2.5 shadow-2xl shadow-black">
            <video
              controls
              playsInline
              preload="none"
              poster="/videos/kizuno-reel-poster.jpg"
              width={720}
              height={1280}
              aria-label="Vídeo de 80 segundos: como o Kizuno funciona numa festa"
              className="aspect-[9/16] w-full rounded-[2rem] bg-ink object-cover"
            >
              <source src="/videos/kizuno-reel.mp4" type="video/mp4" />
              Seu navegador não toca este vídeo.
            </video>
          </div>
          <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-gold/5 blur-3xl" />
        </div>
      </div>
    </section>
  )
}
