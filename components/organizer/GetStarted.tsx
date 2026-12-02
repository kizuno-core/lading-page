const steps = [
  { title: 'Conte como é a sua casa', description: 'Os dias de evento, o público e como você vende hoje.' },
  { title: 'A gente monta junto', description: 'Cardápio, ingressos e equipe prontos no painel, numa conversa.' },
  { title: 'Você vende na próxima noite', description: 'E acompanha tudo ao vivo, com a gente de plantão.' },
]

export function GetStarted() {
  return (
    <section id="comecar" className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
          Como começar
        </h2>

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-400">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
