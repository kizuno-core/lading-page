import Image, { type StaticImageData } from 'next/image'
import appCardapio from '@/assets/value/app-cardapio.png'
import appAbaKizuno from '@/assets/value/app-aba-kizuno.png'
import appIngressoQr from '@/assets/value/app-ingresso-qr.png'
import painelCaixa from '@/assets/value/painel-caixa.png'
import painelComunidade from '@/assets/value/painel-comunidade.png'
import painelPromoters from '@/assets/value/painel-promoters.png'
import painelPedidos from '@/assets/value/painel-pedidos.png'
import { ZoomableShot } from './ZoomableShot'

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
      { image: painelPedidos, alt: 'Quadro de pedidos do bar no painel: novo, preparando e pronto', kind: 'screen' },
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

const PHONE = 'w-full rounded-[1.6rem] border border-gold/15 shadow-2xl shadow-black'
const SCREEN = 'w-full rounded-xl border border-gold/15 shadow-2xl shadow-black'
const SCREEN_SIZES = '(min-width: 1280px) 68rem, 94vw'

function Phone({ shot, className = '' }: { shot: Shot; className?: string }) {
  return (
    <Image
      src={shot.image}
      alt={shot.alt}
      sizes="(min-width: 1024px) 18rem, 42vw"
      className={`${PHONE} ${className}`}
    />
  )
}

function Screen({ shot }: { shot: Shot }) {
  return <ZoomableShot image={shot.image} alt={shot.alt} sizes={SCREEN_SIZES} className={SCREEN} />
}

// As telas de cada resultado, grandes: celulares lado a lado e cada tela do
// painel na largura da seção (abre ampliada ao tocar). Com um celular só, ele
// fica por cima do canto do painel.
function Shots({ shots }: { shots: Shot[] }) {
  const phones = shots.filter((shot) => shot.kind === 'phone')
  const screens = shots.filter((shot) => shot.kind === 'screen')

  if (phones.length === 1 && screens.length === 1) {
    return (
      <div className="relative mx-auto w-full max-w-5xl pb-12 pr-4 sm:pr-10">
        <Screen shot={screens[0]} />
        <Phone shot={phones[0]} className="absolute bottom-0 right-0 !w-[24%] max-w-[15rem]" />
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8">
      {phones.length > 0 && (
        <div className="flex w-full justify-center gap-5 sm:gap-8">
          {phones.map((shot) => (
            <div key={shot.alt} className="w-[44%] max-w-[16rem]">
              <Phone shot={shot} />
            </div>
          ))}
        </div>
      )}
      {screens.map((shot) => (
        <Screen key={shot.alt} shot={shot} />
      ))}
    </div>
  )
}

export function Outcomes() {
  return (
    <section id="como-funciona" className="bg-ink px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="mx-auto max-w-2xl text-center font-[family-name:var(--font-archivo-black)] text-3xl leading-tight tracking-tight text-white sm:text-4xl">
          Como o Kizuno faz a sua casa vender mais
        </h2>

        <div className="mt-20 space-y-28">
          {outcomes.map((outcome) => (
            <article key={outcome.title}>
              <div className="mx-auto max-w-2xl text-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">{outcome.kicker}</span>
                <h3 className="mt-3 font-[family-name:var(--font-archivo-black)] text-2xl leading-tight tracking-tight text-white sm:text-3xl">
                  {outcome.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-gray-400">{outcome.text}</p>
              </div>
              <div className="mt-12">
                <Shots shots={outcome.shots} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
