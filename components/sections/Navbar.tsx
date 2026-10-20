export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gold/10 bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="font-[family-name:var(--font-archivo-black)] text-xl tracking-widest text-gold">
          KIZUNO
        </span>

        <div className="flex items-center gap-6">
          <a
            href="#produtores"
            className="hidden text-sm font-medium text-gray-400 transition-colors hover:text-gold sm:inline"
          >
            Para produtores
          </a>
          <a
            href="#download"
            className="rounded-lg border border-gold px-5 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink"
          >
            Baixar o app
          </a>
        </div>
      </div>
    </nav>
  )
}
