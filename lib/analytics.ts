// Eventos de conversão para o Google Analytics e o Clarity. Os dois só existem
// na janela depois que a pessoa aceita os cookies; sem isso, nada é enviado.
type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void
type Clarity = (command: 'event', name: string) => void

declare global {
  interface Window {
    gtag?: Gtag
    clarity?: Clarity
  }
}

export type ConversionEvent = 'cta_click' | 'generate_lead' | 'video_play'

export function trackEvent(name: ConversionEvent, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', name, params)
  window.clarity?.('event', name)
}
