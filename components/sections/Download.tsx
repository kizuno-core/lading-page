import { StoreBadges } from '@/components/ui/StoreBadges'

export function Download() {
  return (
    <section id="download" className="bg-ink px-6 py-24 text-white">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight sm:text-4xl">
          Encontre seu próximo <span className="text-gold">rolê</span>
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          Baixe o Kizuno e garanta seus ingressos. Começando por Pelotas.
        </p>
        <StoreBadges className="mt-10 justify-center" />
      </div>
    </section>
  )
}
