'use client'

import { trackEvent } from '@/lib/analytics'

// O único botão de ação da página: leva ao formulário da conversa.
export function DemoCta({ origin, className = '' }: { origin: string; className?: string }) {
  return (
    <a
      href="#contato"
      onClick={() => trackEvent('cta_click', { origin })}
      className={`inline-flex items-center justify-center rounded-lg bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${className}`}
    >
      Quero ver na minha casa
    </a>
  )
}
