'use client'

import { trackEvent } from '@/lib/analytics'

type TrackedVideoProps = {
  name: string
  src: string
  poster: string
  width: number
  height: number
  label: string
  className: string
}

// Vídeo com controles e capa, sem baixar nada antes do play (o link é aberto
// muito pelo celular, no WhatsApp). O primeiro play vira evento de medição.
export function TrackedVideo({ name, src, poster, width, height, label, className }: TrackedVideoProps) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      className={className}
      onPlay={(event) => {
        if (event.currentTarget.dataset.tracked) return
        event.currentTarget.dataset.tracked = '1'
        trackEvent('video_play', { video: name })
      }}
    >
      <source src={src} type="video/mp4" />
      Seu navegador não toca este vídeo.
    </video>
  )
}
