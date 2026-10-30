// Mesma noite de exemplo do vídeo (docs/apresentacao/organizador/numeros-exemplo.json
// no monorepo): Casa Aurora, 300 de pista e 60 de camarote, premissa moderada.
// São vendas a mais (bruto), antes da taxa do meio de pagamento.
const gains = [
  { label: 'Bar', value: 3108, detail: 'pedido pelo app, sem gente desistindo da fila' },
  { label: 'Ingressos', value: 1296, detail: 'promoter com cupom e o convite pra comunidade' },
  { label: 'Upgrades', value: 600, detail: '20 pessoas da pista no camarote que sobrou' },
]

const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const EXAMPLE_TOTAL = gains.reduce((total, gain) => total + gain.value, 0)

export function ExampleResult() {
  return (
    <section id="resultado" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold">No fim da noite</span>
        <p
          data-testid="example-total"
          className="mt-4 font-[family-name:var(--font-archivo-black)] text-5xl tracking-tight text-white sm:text-7xl"
        >
          + {reais.format(EXAMPLE_TOTAL)}
        </p>
        <p className="mt-4 text-lg text-gray-400">
          a mais em vendas na mesma festa, e cada venda cai direto na sua conta do Mercado Pago.
        </p>

        <div className="mt-14 grid gap-6 text-left sm:grid-cols-3">
          {gains.map((gain) => (
            <div key={gain.label} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <p className="text-sm font-semibold text-gray-400">{gain.label}</p>
              <p data-testid="example-gain" className="mt-1 font-[family-name:var(--font-archivo-black)] text-2xl text-gold">
                {reais.format(gain.value)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{gain.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Números de exemplo: uma noite na Casa Aurora, com 300 lugares de pista e 60 de camarote,
          em vendas antes da taxa do meio de pagamento. Não é uma promessa de resultado.
        </p>
      </div>
    </section>
  )
}
