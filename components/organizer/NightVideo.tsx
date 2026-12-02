import { TrackedVideo } from './TrackedVideo'

export function NightVideo() {
  return (
    <section className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
            Veja uma noite com o Kizuno
          </h2>
          <p className="mt-4 text-lg text-gray-500">Dois minutos, do primeiro pedido ao fechamento da noite.</p>
        </div>

        <TrackedVideo
          name="2-minutos"
          poster="/videos/kizuno-organizer-poster.jpg"
          src="/videos/kizuno-organizer.mp4"
          width={1280}
          height={720}
          label="Vídeo de dois minutos: uma noite numa casa com o Kizuno"
          className="aspect-video w-full rounded-2xl border border-gold/15 bg-ink-muted"
        />
      </div>
    </section>
  )
}
