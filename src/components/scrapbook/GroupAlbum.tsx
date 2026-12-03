import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AlbumImage } from './AlbumImage'
import { PhotoLightbox } from './PhotoLightbox'
import type { MemoryPhoto } from '../../data/types'
import './group-album.css'

interface GroupAlbumProps {
  title: string
  photos: MemoryPhoto[]
  preview: boolean
  fallback: string
}

export function GroupAlbum({ title, photos, preview, fallback }: GroupAlbumProps) {
  const [index, setIndex] = useState(0)
  const [viewing, setViewing] = useState(false)
  const opener = useRef<HTMLButtonElement>(null)
  const current = index % photos.length
  const photo = photos[current]
  const description = photo.caption || (preview ? 'Ảnh minh họa ' : 'Ảnh nhóm ') + (current + 1)
  const layers = [1, 2].slice(0, photos.length - 1)

  function step(direction: number) {
    setIndex((previous) => (previous + direction + photos.length) % photos.length)
  }

  return (
    <section className="group-album" aria-label={title}>
      <div className="group-album-stack">
        {layers.map((offset) => (
          <div key={offset} className={`group-album-print group-album-layer group-album-layer-${offset}`} aria-hidden="true">
            <AlbumImage src={photos[(current + offset) % photos.length].src} fallback={fallback} loading="lazy" alt="" />
          </div>
        ))}
        <button
          type="button"
          className="group-album-print group-album-front"
          ref={opener}
          aria-label={'Mở ảnh ' + description}
          aria-haspopup="dialog"
          onClick={() => setViewing(true)}
        >
          <span className="group-album-picture" key={photo.id}>
            <AlbumImage src={photo.src} fallback={fallback} loading="lazy" alt={description} />
          </span>
        </button>
        {photos.length > 1 && <>
          <button className="album-icon-button group-album-prev" type="button" aria-label="Lật về ảnh trước" onClick={() => step(-1)}>
            <ChevronLeft size={21} aria-hidden="true" />
          </button>
          <button className="album-icon-button group-album-next" type="button" aria-label="Lật sang ảnh sau" onClick={() => step(1)}>
            <ChevronRight size={21} aria-hidden="true" />
          </button>
          <span className="group-album-status" aria-live="polite">Ảnh {current + 1} / {photos.length}</span>
        </>}
      </div>
      {viewing && (
        <PhotoLightbox photos={photos} index={current} onChange={setIndex} fallback={fallback} immersive onClose={() => {
          setViewing(false)
          requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
        }} />
      )}
    </section>
  )
}
