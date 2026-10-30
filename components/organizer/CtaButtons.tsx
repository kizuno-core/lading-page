import { externalLinkProps, INSTAGRAM_DIRECT_URL, ORGANIZER_SIGNUP_URL } from '@/lib/links'

// A conversa no direct vem primeiro: é a chamada do Reel e do anúncio.
export function CtaButtons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={INSTAGRAM_DIRECT_URL}
        {...externalLinkProps(INSTAGRAM_DIRECT_URL)}
        className="inline-flex items-center justify-center rounded-lg bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      >
        Chamar no direct
      </a>
      <a
        href={ORGANIZER_SIGNUP_URL}
        className="inline-flex items-center justify-center rounded-lg border border-gold/40 px-7 py-4 text-base font-semibold text-gold transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        Criar conta de produtor
      </a>
    </div>
  )
}
