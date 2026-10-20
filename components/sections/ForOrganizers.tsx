import { ORGANIZER_SIGNUP_URL } from '@/lib/links'

const features = [
  { title: 'Eventos e lotes', description: 'Crie o evento, monte os lotes e publique no app.' },
  { title: 'Cardápio e bar', description: 'Seu público pede e paga pelo celular e retira com QR.' },
  { title: 'Promoções na noite', description: 'Happy hour, desconto em produto ou lote e cupom, ao vivo.' },
  { title: 'Portaria com equipe', description: 'Sua equipe escaneia ingressos, bebidas e convidados pelo app.' },
  { title: 'Clientes e relatórios', description: 'Quem comprou, quanto gastou e quais eventos frequentou.' },
  { title: 'Dinheiro na sua conta', description: 'Cada venda cai direto na sua conta Mercado Pago.' },
]

export function ForOrganizers() {
  return (
    <section id="produtores" className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-gold">
            Para produtores e casas
          </span>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
            Faça a festa. A gente cuida do resto.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Ingresso, bar, portaria e promoções num painel só, com o seu público já no app.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-gold/15 bg-ink-muted p-6">
              <h3 className="text-base font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 rounded-2xl border border-gold/30 bg-ink-muted p-8 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <p className="font-[family-name:var(--font-archivo-black)] text-3xl text-gold">A partir de 5%</p>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">
              Por venda, já com as taxas de Pix e cartão incluídas. Você não paga nada por cima.
              Sem mensalidade e sem taxa de adesão: você só paga quando vende.
            </p>
          </div>
          <a
            href={ORGANIZER_SIGNUP_URL}
            className="inline-flex flex-shrink-0 items-center justify-center rounded-lg bg-gold px-8 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Criar conta de produtor
          </a>
        </div>
      </div>
    </section>
  )
}
