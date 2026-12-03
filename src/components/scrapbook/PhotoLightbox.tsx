import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AlbumImage } from './AlbumImage'
import type { MemoryPhoto } from '../../data/types'

interface PhotoLightboxProps {
  photos: MemoryPhoto[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
  fallback: string
  immersive?: boolean
}

export function PhotoLightbox({ photos, index, onChange, onClose, fallback, immersive = false }: PhotoLightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const photo = photos[index]
  const count = photos.length

  function step(delta: number) {
    if (count > 1) onChange((index + delta + count) % count)
  }

  useEffect(() => {
    const element = dialog.current
    const previousOverflow = document.body.style.overflow
    element?.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className={'album-lightbox' + (immersive ? ' album-lightbox--immersive' : '')}
      aria-label="Ảnh kỷ niệm"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="album-lightbox-inner">
        <button className="album-icon-button album-lightbox-close" aria-label="Đóng ảnh" onClick={onClose}><X size={23} /></button>
        <figure
          className="album-lightbox-photo"
          onPointerDown={(event) => {
            if (event.pointerType === 'touch') touch.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerCancel={() => { touch.current = null }}
          onPointerUp={(event) => {
            if (!touch.current) return
            const distanceX = event.clientX - touch.current.x
            const distanceY = event.clientY - touch.current.y
            touch.current = null
            if (Math.abs(distanceX) > 42 && Math.abs(distanceX) > Math.abs(distanceY)) step(distanceX < 0 ? 1 : -1)
          }}
        >
          <AlbumImage
            src={photo.src}
            fallback={fallback}
            alt={photo.caption ?? 'Ảnh trong album kỷ niệm'}
            loading="eager"
            draggable={false}
          />
          <figcaption aria-live="polite">
            {photo.caption && <span>{photo.caption}</span>}
            {photo.date && <time>{photo.date}</time>}
            {count > 1 && <small>Ảnh {index + 1} / {count}</small>}
          </figcaption>
        </figure>
        {count > 1 && <>
          <button className="album-icon-button album-lightbox-prev" aria-label="Ảnh trước" onClick={() => step(-1)}><ChevronLeft size={25} /></button>
          <button className="album-icon-button album-lightbox-next" aria-label="Ảnh tiếp theo" onClick={() => step(1)}><ChevronRight size={25} /></button>
        </>}
      </div>
    </dialog>
  )
}
