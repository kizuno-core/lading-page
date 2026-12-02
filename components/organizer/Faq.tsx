const questions = [
  {
    question: 'Preciso trocar meu caixa ou minha maquininha?',
    answer: 'Não. O Kizuno roda ao lado do que você já usa. Dá para começar só pela porta ou só pelo bar.',
  },
  {
    question: 'O cliente precisa baixar o app?',
    answer:
      'Não. Ele compra o ingresso e pede no bar pelo link, no navegador. Quem baixa o app vê no mapa onde está cheio e quais amigos vão.',
  },
  {
    question: 'Quando o dinheiro cai?',
    answer: 'Cada venda pelo app cai direto na sua conta, e o Pix cai na hora. O Kizuno não segura o valor.',
  },
  {
    question: 'Quanto custa?',
    answer:
      'Não tem mensalidade nem adesão. Você paga uma taxa só sobre o que vende pelo app, e pode repassar ao cliente. Na conversa a gente mostra a tabela.',
  },
  {
    question: 'E se der problema na noite?',
    answer: 'Você fala direto com a gente pelo WhatsApp, inclusive durante o evento. Na primeira noite, a gente fica junto.',
  },
  {
    question: 'Tem contrato ou fidelidade?',
    answer: 'Não. Você usa enquanto fizer sentido para a sua casa.',
  },
]

export function Faq() {
  return (
    <section id="perguntas" className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
          Perguntas de quem tem casa
        </h2>
        <div className="mt-10 divide-y divide-white/5 rounded-2xl border border-gold/15 bg-ink-muted">
          {questions.map((item) => (
            <details key={item.question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white">
                {item.question}
                <span aria-hidden className="text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-gray-400">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
