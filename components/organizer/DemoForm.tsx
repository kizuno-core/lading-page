'use client'

import { type FormEvent } from 'react'
import { trackEvent } from '@/lib/analytics'
import { salesWhatsAppUrl } from '@/lib/links'

export type DemoRequest = { name: string; venue: string; city: string; nextEvent: string }

// A mensagem que chega no WhatsApp da Luísa já diz quem é, de onde e quando.
export function demoMessage({ name, venue, city, nextEvent }: DemoRequest) {
  const place = city ? `${venue}, em ${city}` : venue
  const next = nextEvent ? ` O próximo evento é ${nextEvent}.` : ''
  return `Oi, Luísa! Sou ${name}, da ${place}. Quero ver como o Kizuno funciona na minha casa.${next}`
}

const fieldClass =
  'mt-2 w-full rounded-lg border border-white/10 bg-ink px-4 py-3 text-base text-white placeholder:text-gray-600 focus:border-gold focus:outline-none'

export function DemoForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const request = { name: value('nome'), venue: value('casa'), city: value('cidade'), nextEvent: value('proximo') }
    trackEvent('generate_lead', { city: request.city })
    window.location.href = salesWhatsAppUrl(demoMessage(request))
  }

  return (
    <section id="contato" className="bg-ink px-6 py-24">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl leading-tight tracking-tight text-white sm:text-4xl">
            Veja como fica <span className="text-gold">na sua casa</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-400">
            Mande os dados e a Luísa, do nosso time, te chama no WhatsApp para uma conversa de 15 minutos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-2xl border border-gold/15 bg-ink-muted p-6 sm:p-8">
          <label className="block text-sm font-semibold text-gray-300">
            Seu nome
            <input name="nome" required autoComplete="name" className={fieldClass} />
          </label>
          <label className="mt-5 block text-sm font-semibold text-gray-300">
            Nome da casa
            <input name="casa" required autoComplete="organization" className={fieldClass} />
          </label>
          <label className="mt-5 block text-sm font-semibold text-gray-300">
            Cidade <span className="font-normal text-gray-500">(opcional)</span>
            <input name="cidade" autoComplete="address-level2" className={fieldClass} />
          </label>
          <label className="mt-5 block text-sm font-semibold text-gray-300">
            Próximo evento <span className="font-normal text-gray-500">(opcional)</span>
            <input name="proximo" placeholder="sexta, 12/12" className={fieldClass} />
          </label>
          <button
            type="submit"
            className="mt-7 w-full rounded-lg bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Chamar no WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
