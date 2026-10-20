import Image, { type StaticImageData } from 'next/image'
import discoverScreen from '@/assets/screens/discover.png'
import ticketScreen from '@/assets/screens/ticket.png'
import entryScreen from '@/assets/screens/entry.png'
import nightScreen from '@/assets/screens/night.png'
import profileScreen from '@/assets/screens/profile.png'

type Screen = {
  image: StaticImageData
  alt: string
  title: string
  points: string[]
}

const screens: Screen[] = [
  {
    image: discoverScreen,
    alt: 'Mapa do Kizuno com eventos e amigos próximos',
    title: 'O mapa da noite na sua cidade',
    points: [
      'Eventos, festas e shows no mapa da cidade',
      'Filtre por hoje, amanhã, fim de semana ou este mês',
      'Veja quais amigos vão a cada evento',
    ],
  },
  {
    image: ticketScreen,
    alt: 'Tela de evento do Kizuno com lotes de ingresso',
    title: 'Lote escolhido, ingresso garantido',
    points: ['Escolha o lote e a quantidade', 'Pague com Pix ou cartão, direto no app'],
  },
  {
    image: entryScreen,
    alt: 'Ingresso do Kizuno com QR code para a entrada',
    title: 'Seu ingresso sempre no bolso',
    points: [
      'Todos os seus ingressos ficam no app, sem procurar no e-mail',
      'Mostre o QR na porta, sem imprimir nada',
    ],
  },
  {
    image: nightScreen,
    alt: 'Tela da noite no Kizuno com cardápio, pedidos e promoções',
    title: 'O bar na palma da mão',
    points: [
      'Peça comida e bebida pelo celular, sem fila',
      'Acompanhe o pedido até ficar pronto para retirar',
      'Promoções da noite e quem você conhece que está lá',
    ],
  },
  {
    image: profileScreen,
    alt: 'Perfil do Kizuno com interesses e histórico de eventos',
    title: 'Sua história na noite',
    points: ['Seus interesses e seus amigos', 'Todos os eventos por onde você passou'],
  },
]

export function Screens() {
  return (
    <section className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl space-y-24">
        {screens.map((screen, index) => (
          <div key={screen.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className={`mx-auto w-full max-w-xs ${index % 2 === 1 ? 'md:order-last' : ''}`}>
              <Image
                src={screen.image}
                alt={screen.alt}
                sizes="(min-width: 768px) 320px, 80vw"
                placeholder="blur"
                className="rounded-3xl"
              />
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
                {screen.title}
              </h2>
              <ul className="mt-6 space-y-3">
                {screen.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-lg text-gray-400">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
