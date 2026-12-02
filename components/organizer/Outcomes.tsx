import Image, { type StaticImageData } from 'next/image'
import appCardapio from '@/assets/value/app-cardapio.png'
import appAbaKizuno from '@/assets/value/app-aba-kizuno.png'
import appIngressoQr from '@/assets/value/app-ingresso-qr.png'
import painelCaixa from '@/assets/value/painel-caixa.png'
import painelComunidade from '@/assets/value/painel-comunidade.png'
import painelPromoters from '@/assets/value/painel-promoters.png'

type Shot = { image: StaticImageData; alt: string; kind: 'phone' | 'screen' }

type Outcome = {
  kicker: string
  title: string
  text: string
  shots: Shot[]
}

// Três resultados para a casa, cada um com a tela real que entrega ele.
const outcomes: Outcome[] = [
  {
    kicker: 'Bar',
    title: 'O bar vende mais, sem fila',
    text: 'O cliente pede e paga pelo celular de onde estiver, e só passa no balcão para retirar com QR. A promoção da noite chega na hora no celular de quem está na casa.',
    shots: [
      { image: appCardapio, alt: 'Cardápio da casa no app, com foto e preço de cada item', kind: 'phone' },
      { image: appAbaKizuno, alt: 'Aba da noite no app, com o pedido e as promoções da casa', kind: 'phone' },
    ],
  },
  {
    kicker: 'Porta e caixa',
    title: 'A porta anda e o caixa fecha',
    text: 'O ingresso é um QR que a sua equipe lê com o próprio celular. No balcão, ela cobra em dinheiro, Pix ou maquininha, e você acompanha a noite ao vivo.',
    shots: [
      { image: appIngressoQr, alt: 'Ingresso com QR no celular do cliente', kind: 'phone' },
      { image: painelCaixa, alt: 'Caixa do balcão no painel, com a comanda e o total', kind: 'screen' },
    ],
  },
  {
    kicker: 'Público',
    title: 'Quem veio volta na próxima',
    text: 'Quem comprou fica com a sua casa e recebe o convite da próxima noite. Cada promoter tem o seu link, e você vê quem vende de verdade.',
    shots: [
      { image: painelComunidade, alt: 'Clientes da casa no painel, com quanto cada um gastou', kind: 'screen' },
      { image: painelPromoters, alt: 'Vendas de cada promoter no painel', kind: 'screen' },
    ],
  },
]

function Shots({ shots }: { shots: Shot[] }) {
  const phones = shots.filter((shot) => shot.kind === 'phone')
  const screens = shots.filter((shot) => shot.kind === 'screen')

  // Painel com o celular por cima, no canto: a tela do cliente e a da casa juntas.
  if (phones.length === 1 && screens.length === 1) {
    return (
      <div className="relative mx-auto w-full max-w-lg pb-10 pr-6">
        <Image
          src={screens[0].image}
          alt={screens[0].alt}
          sizes="(min-width: 768px) 32rem, 92vw"
          className="w-full rounded-xl border border-gold/15 shadow-2xl shadow-black"
        />
        <Image
          src={phones[0].image}
          alt={phones[0].alt}
          sizes="(min-width: 768px) 9rem, 30vw"
          className="absolute bottom-0 right-0 w-[30%] rounded-[1.3rem] border border-gold/20 shadow-2xl shadow-black"
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-5">
      {phones.length > 0 && (
        <div className="flex justify-center gap-4">
          {phones.map((shot) => (
            <Image
              key={shot.alt}
              src={shot.image}
              alt={shot.alt}
              sizes="(min-width: 768px) 12rem, 40vw"
              className="w-[42%] max-w-[12rem] rounded-[1.6rem] border border-gold/15 shadow-2xl shadow-black"
            />
          ))}
        </div>
      )}
      {screens.map((shot) => (
        <Image
          key={shot.alt}
          src={shot.image}
          alt={shot.alt}
          sizes="(min-width: 768px) 32rem, 92vw"
          className="w-full max-w-lg rounded-xl border border-gold/15 shadow-2xl shadow-black"
        />
      ))}
    </div>
  )
}

export function Outcomes() {
  return (
    <section id="como-funciona" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-2xl font-[family-name:var(--font-archivo-black)] text-3xl leading-tight tracking-tight text-white sm:text-4xl">
          Como o Kizuno faz a sua casa vender mais
        </h2>

        <div className="mt-16 space-y-24">
          {outcomes.map((outcome, index) => (
            <article key={outcome.title} className="grid items-center gap-10 md:grid-cols-2">
              <div className={index % 2 === 1 ? 'md:order-last' : ''}>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">{outcome.kicker}</span>
                <h3 className="mt-3 font-[family-name:var(--font-archivo-black)] text-2xl leading-tight tracking-tight text-white sm:text-3xl">
                  {outcome.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-gray-400">{outcome.text}</p>
              </div>
              <Shots shots={outcome.shots} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
