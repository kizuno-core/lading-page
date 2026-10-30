import Image, { type StaticImageData } from 'next/image'
import communityInvite from '@/assets/organizer/community-invite.png'
import stalledBatchAlert from '@/assets/organizer/stalled-batch-alert.png'
import promoterRanking from '@/assets/organizer/promoter-ranking.png'
import eventMap from '@/assets/organizer/event-map.png'
import doorScan from '@/assets/organizer/door-scan.png'
import barPickupQr from '@/assets/organizer/bar-pickup-qr.png'
import promotionInApp from '@/assets/organizer/promotion-in-app.png'
import upgradeOffer from '@/assets/organizer/upgrade-offer.png'
import liveNightSummary from '@/assets/organizer/live-night-summary.png'

type Shot = { image: StaticImageData; alt: string }

// Recorte do painel entra na coluna ao lado do texto; a tela inteira do painel
// ('wide') entra embaixo, na largura toda, para dar para ler; o app entra em pé.
type Media = { kind: 'panel' | 'wide'; shot: Shot } | { kind: 'phones'; shots: Shot[] }

type Feature = {
  kicker: string
  title: string
  points: string[]
  media: Media
}

const features: Feature[] = [
  {
    kicker: 'Comunidade',
    title: 'Quem compra com você vira a sua comunidade',
    points: [
      'Cada cliente que compra fica com você, não com a plataforma',
      'O convite da próxima festa sai com um clique, direto no celular deles',
      'Junte também quem curte o estilo da festa: funk, eletrônica, sertanejo',
    ],
    media: {
      kind: 'panel',
      shot: { image: communityInvite, alt: 'Painel do Kizuno convidando a comunidade de 2.310 pessoas para a festa' },
    },
  },
  {
    kicker: 'Lote parado',
    title: 'O painel avisa antes de virar prejuízo',
    points: [
      'Lote vendendo devagar? Você vê no resumo do evento',
      'Dali mesmo cria um cupom ou avisa quem curte o estilo',
    ],
    media: {
      kind: 'wide',
      shot: { image: stalledBatchAlert, alt: 'Aviso no painel: o 1º lote da pista vendeu pouco em 3 dias' },
    },
  },
  {
    kicker: 'Promoter',
    title: 'Cada promoter com o próprio cupom',
    points: [
      'Você vê quem vende de verdade, sem pedir print',
      'Ingressos e receita de cada um, ao vivo',
    ],
    media: {
      kind: 'wide',
      shot: { image: promoterRanking, alt: 'Ranking de vendas por promoter no painel do Kizuno' },
    },
  },
  {
    kicker: 'Na noite',
    title: 'O mapa mostra onde está cheio, e a porta anda',
    points: [
      'O público vê no mapa onde está bombando e quais amigos chegaram',
      'Na porta, a sua equipe lê o ingresso com o próprio celular',
    ],
    media: {
      kind: 'phones',
      shots: [
        { image: eventMap, alt: 'Mapa do Kizuno com o evento e os amigos que chegaram' },
        { image: doorScan, alt: 'Celular da equipe validando um ingresso na porta' },
      ],
    },
  },
  {
    kicker: 'Bar',
    title: 'O bar no bolso, sem fila e sem maquininha',
    points: [
      'A pessoa abre a aba Kizuno e pede a bebida sem sair da pista',
      'Retira com o QR, e o pedido já chega pago',
    ],
    media: {
      kind: 'phones',
      shots: [
        { image: barPickupQr, alt: 'Pedido do bar no app com o QR para retirar' },
      ],
    },
  },
  {
    kicker: 'Estoque e camarote',
    title: 'Promoção na hora e upgrade pro camarote',
    points: [
      'Estoque parado? Você cria a promoção e ela chega no celular de quem está lá',
      'Sobrou camarote? Ofereça o upgrade pra quem está na pista',
    ],
    media: {
      kind: 'phones',
      shots: [
        { image: promotionInApp, alt: 'Promoção da noite aparecendo na aba Kizuno do app' },
        { image: upgradeOffer, alt: 'Oferta de upgrade da pista para o camarote no app' },
      ],
    },
  },
  {
    kicker: 'Painel',
    title: 'Tudo ao vivo, e o dinheiro direto na sua conta',
    points: [
      'Quem entrou, ingressos e bar, atualizados durante a festa',
      'Cada venda cai direto na sua conta do Mercado Pago',
    ],
    media: {
      kind: 'wide',
      shot: { image: liveNightSummary, alt: 'Resumo da noite ao vivo no painel: entradas, receita de ingressos e do bar' },
    },
  },
]

function FeatureMedia({ media }: { media: Media }) {
  if (media.kind !== 'phones') {
    return (
      <Image
        src={media.shot.image}
        alt={media.shot.alt}
        sizes={media.kind === 'wide' ? '(min-width: 1024px) 1024px, 95vw' : '(min-width: 768px) 480px, 90vw'}
        placeholder="blur"
        className="w-full rounded-2xl border border-gold/15"
      />
    )
  }

  return (
    <div className={`mx-auto flex gap-4 ${media.shots.length > 1 ? 'max-w-sm' : 'max-w-[11rem]'}`}>
      {media.shots.map((shot) => (
        <Image
          key={shot.alt}
          src={shot.image}
          alt={shot.alt}
          sizes="(min-width: 768px) 180px, 42vw"
          placeholder="blur"
          className="min-w-0 flex-1 rounded-3xl"
        />
      ))}
    </div>
  )
}

// O print largo vai embaixo do texto, na largura toda; os outros alternam de lado.
function mediaColumnClass(feature: Feature, index: number) {
  if (feature.media.kind === 'wide') return 'order-last md:col-span-2'
  return index % 2 === 1 ? 'md:order-last' : ''
}

function textColumnClass(feature: Feature) {
  return feature.media.kind === 'wide' ? 'md:col-span-2 md:max-w-2xl' : ''
}

export function Features() {
  return (
    <section id="como-funciona" className="bg-ink-soft px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-20 text-center font-[family-name:var(--font-archivo-black)] text-3xl tracking-tight text-white sm:text-4xl">
          No Kizuno, a festa inteira num lugar só
        </h2>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div key={feature.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={mediaColumnClass(feature, index)}>
                <FeatureMedia media={feature.media} />
              </div>

              <div className={textColumnClass(feature)}>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">{feature.kicker}</span>
                <h3 className="mt-3 font-[family-name:var(--font-archivo-black)] text-2xl tracking-tight text-white sm:text-3xl">
                  {feature.title}
                </h3>
                <ul className="mt-6 space-y-3">
                  {feature.points.map((point) => (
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
      </div>
    </section>
  )
}
