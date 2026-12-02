const losses = [
  {
    title: 'Fila no bar',
    description: 'Quem espera demais desiste do segundo pedido, e a conta da noite fica menor.',
  },
  {
    title: 'Porta travada',
    description: 'Lista no papel, comprovante de Pix e nome por nome. A entrada anda devagar.',
  },
  {
    title: 'Quem veio some',
    description: 'No fim da noite você não sabe quem era, nem como chamar de novo.',
  },
]

export function NightToday() {
  return (
    <section className="bg-ink-soft px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-2xl font-[family-name:var(--font-archivo-black)] text-3xl leading-tight tracking-tight text-white sm:text-4xl">
          Numa noite cheia, a casa perde venda sem perceber
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {losses.map((loss) => (
            <li key={loss.title} className="rounded-2xl border border-white/5 bg-ink-muted p-6">
              <h3 className="text-lg font-semibold text-white">{loss.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-400">{loss.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
