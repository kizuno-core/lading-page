import {
  APP_STORE_URL,
  CONTACT_URL,
  externalLinkProps,
  FAQ_URL,
  INSTAGRAM_DIRECT_URL,
  INSTAGRAM_URL,
  ORGANIZER_SIGNUP_URL,
  PLAY_STORE_URL,
  SALES_WHATSAPP_URL,
  PRIVACY_URL,
  TERMS_URL,
} from '@/lib/links'

const appLinks = [
  { label: 'Para quem vai à festa', href: '/app' },
  { label: 'App Store', href: APP_STORE_URL },
  { label: 'Google Play', href: PLAY_STORE_URL },
  { label: 'Perguntas frequentes', href: FAQ_URL },
]

const companyLinks = [
  { label: 'Falar no WhatsApp', href: SALES_WHATSAPP_URL },
  { label: 'Chamar no direct', href: INSTAGRAM_DIRECT_URL },
  { label: 'Criar conta de produtor', href: ORGANIZER_SIGNUP_URL },
  { label: 'Contato', href: CONTACT_URL },
]

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              {...externalLinkProps(link.href)}
              className="text-sm text-gray-600 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-ink-soft px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-archivo-black)] text-xl tracking-tight text-white">
              KIZUNO
            </p>
            <p className="mt-2 text-sm text-gray-500">Ingresso, bar e caixa para pub e casa com evento. Feito em Pelotas/RS.</p>
            <a
              href={INSTAGRAM_URL}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-gray-600 transition-colors hover:text-gold"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
              </svg>
            </a>
          </div>

          <FooterColumn title="App" links={appLinks} />
          <FooterColumn title="Kizuno" links={companyLinks} />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-gray-600">© 2026 Kizuno. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 transition-colors hover:text-gold">
              Política de Privacidade
            </a>
            <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 transition-colors hover:text-gold">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
