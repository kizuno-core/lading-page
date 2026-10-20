import Image from 'next/image'
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/links'

const BADGE_HEIGHT = 48

// The accessible name matches the visible badge text (WCAG 2.5.3).
const badges = [
  {
    href: APP_STORE_URL,
    src: '/badges/app-store.svg',
    alt: 'Download on the App Store',
    intrinsic: { width: 119.66, height: 40 },
  },
  {
    href: PLAY_STORE_URL,
    src: '/badges/google-play.png',
    alt: 'Disponível no Google Play',
    intrinsic: { width: 600, height: 186 },
  },
]

function widthAtBadgeHeight({ width, height }: { width: number; height: number }) {
  return Math.round(BADGE_HEIGHT * (width / height))
}

export function StoreBadges({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {badges.map((badge) => (
        <a
          key={badge.href}
          href={badge.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Image
            src={badge.src}
            alt={badge.alt}
            width={widthAtBadgeHeight(badge.intrinsic)}
            height={BADGE_HEIGHT}
          />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ))}
    </div>
  )
}
