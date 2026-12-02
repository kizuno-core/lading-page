'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { PRIVACY_URL } from '@/lib/links'

const CONSENT_KEY = 'kizuno-consent'
// Os IDs são públicos (aparecem no código da página). Ficam aqui, e não só no
// ambiente do build, para o deploy não depender de variável esquecida.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? 'G-Y6R6V9X331'
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID ?? 'zmwre8si12'
// Só o site publicado mede: visita local e de teste não suja os relatórios.
const MEASURED_HOST = 'kizuno.com.br'

type Consent = 'all' | 'essential'

// Aviso de cookies e os scripts de medição. Clarity e GA4 só carregam depois
// do "Aceitar", e só em kizuno.com.br; com "Só essenciais", nada carrega.
export function Analytics() {
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined)

  const [measured, setMeasured] = useState(false)

  useEffect(() => {
    setMeasured(window.location.hostname === MEASURED_HOST || process.env.NEXT_PUBLIC_MEASURE_ANY_HOST === '1')
    const saved = window.localStorage.getItem(CONSENT_KEY)
    setConsent(saved === 'all' || saved === 'essential' ? saved : null)
  }, [])

  const choose = (choice: Consent) => {
    window.localStorage.setItem(CONSENT_KEY, choice)
    setConsent(choice)
  }

  return (
    <>
      {consent === 'all' && measured && <MeasurementScripts />}
      {consent === null && <ConsentBanner onChoose={choose} />}
    </>
  )
}

function MeasurementScripts() {
  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {CLARITY_ID && (
        // O id não pode ser "clarity": o navegador expõe elementos com id como
        // window.<id>, e o snippet do Clarity acharia o <script> no lugar dele.
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
    </>
  )
}

function ConsentBanner({ onChoose }: { onChoose: (choice: Consent) => void }) {
  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-gold/20 bg-ink-muted p-5 shadow-2xl shadow-black sm:inset-x-6"
    >
      <p className="text-sm leading-relaxed text-gray-300">
        Usamos cookies para entender como o site é usado e melhorar a página.{' '}
        <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="text-gold underline">
          Política de Privacidade
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => onChoose('all')}
          className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-ink hover:bg-gold-dark"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => onChoose('essential')}
          className="rounded-lg border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold/10"
        >
          Só essenciais
        </button>
      </div>
    </div>
  )
}
