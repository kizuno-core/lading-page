import { externalLinkProps } from '@/lib/links'

type NavLink = { label: string; href: string }

type NavbarProps = {
  links: NavLink[]
  action: NavLink
}

export function Navbar({ links, action }: NavbarProps) {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gold/10 bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="font-[family-name:var(--font-archivo-black)] text-xl tracking-widest text-gold">
          KIZUNO
        </a>

        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden text-sm font-medium text-gray-400 transition-colors hover:text-gold sm:inline"
            >
              {link.label}
            </a>
          ))}
          <a
            href={action.href}
            {...externalLinkProps(action.href)}
            className="rounded-lg border border-gold px-5 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            {action.label}
          </a>
        </div>
      </div>
    </nav>
  )
}
