'use client'

import Image, { type StaticImageData } from 'next/image'
import { useRef } from 'react'

type ZoomableShotProps = {
  image: StaticImageData
  alt: string
  sizes: string
  className: string
}

// Tela do painel que abre em tamanho cheio por cima da página. O <dialog>
// nativo fecha com Esc; um toque em qualquer lugar também fecha.
export function ZoomableShot({ image, alt, sizes, className }: ZoomableShotProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Ampliar: ${alt}`}
        className="group relative block w-full cursor-zoom-in"
      >
        <Image src={image} alt={alt} sizes={sizes} className={className} />
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-gold opacity-0 transition-opacity group-hover:opacity-100">
          Ampliar
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={alt}
        onClick={() => dialog.current?.close()}
        className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-black/85"
      >
        <Image src={image} alt={alt} sizes="96vw" className="h-auto max-h-[92vh] w-auto max-w-[96vw] rounded-xl" />
      </dialog>
    </>
  )
}
