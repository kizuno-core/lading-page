const pains = [
  {
    title: 'Lista de nome no WhatsApp',
    description: 'Cada promoter manda a sua, e no fim da semana ninguém sabe quem pagou.',
  },
  {
    title: 'Comprovante de Pix',
    description: '"Quem é esse?" "Manda o comprovante." A noite começa antes, no seu celular.',
  },
  {
    title: 'Promoter sem número',
    description: 'Todo mundo diz que vendeu. Sem print, você não sabe quem trouxe gente.',
  },
]

export function Pain() {
  return (
    <section className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold">
            Hoje
          </span>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
            Você ainda organiza festa assim?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pains.map((pain) => (
            <div key={pain.title} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <h3 className="text-base font-semibold text-white">{pain.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{pain.description}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-center text-xl leading-relaxed text-gray-300">
          E o seu cliente? Fica na plataforma que vendeu o ingresso, ou você busca ele no
          Instagram a cada evento. <span className="text-gold">A festa é sua, o público não.</span>
        </p>
      </div>
    </section>
  )
}
