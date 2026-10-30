export function NightVideo() {
  return (
    <section className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
            Veja uma noite com o Kizuno
          </h2>
          <p className="mt-4 text-lg text-gray-500">Dois minutos, da venda do ingresso ao dinheiro na conta.</p>
        </div>

        <video
          controls
          playsInline
          preload="none"
          poster="/videos/kizuno-organizer-poster.jpg"
          width={1280}
          height={720}
          aria-label="Vídeo de dois minutos: uma noite de festa organizada com o Kizuno"
          className="aspect-video w-full rounded-2xl border border-gold/15 bg-ink-muted"
        >
          <source src="/videos/kizuno-organizer.mp4" type="video/mp4" />
          Seu navegador não toca este vídeo.
        </video>
      </div>
    </section>
  )
}
