import { CtaButtons } from './CtaButtons'

const steps = [
  { title: 'Chama no direct', description: 'Conta da sua festa: o local, o público e como você vende hoje.' },
  { title: 'A gente monta com você', description: 'Evento, lotes, cardápio e cupons dos promoters no painel.' },
  { title: 'Você vende e acompanha', description: 'Ingresso e bar pelo app, e tudo ao vivo no painel.' },
]

export function GetStarted() {
  return (
    <section id="comecar" className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
          Como começar
        </h2>

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 text-center">
          <p className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
            Kizuno. <span className="text-gold">O laço que conecta você com o seu cliente.</span>
          </p>
          <CtaButtons className="mt-10 justify-center" />
        </div>
      </div>
    </section>
  )
}
