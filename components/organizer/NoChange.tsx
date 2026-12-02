const promises = [
  {
    title: 'Roda ao lado do seu caixa',
    description: 'Não precisa trocar maquininha nem sistema. Você começa pela porta, pelo bar ou pelos dois.',
  },
  {
    title: 'O dinheiro cai na sua conta',
    description: 'Cada venda pelo app vai direto para a sua conta. O Kizuno não segura o seu dinheiro.',
  },
  {
    title: 'Sem mensalidade',
    description: 'Sem mensalidade e sem adesão: você só paga quando vende.',
  },
  {
    title: 'A gente está junto',
    description: 'Montamos a primeira noite com você e ficamos de plantão no WhatsApp durante o evento.',
  },
]

export function NoChange() {
  return (
    <section className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
          Sem trocar o que já funciona
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2">
          {promises.map((promise) => (
            <li key={promise.title} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <h3 className="text-lg font-semibold text-gold">{promise.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-400">{promise.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
