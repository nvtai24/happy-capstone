import { useRef, useState } from 'react'
import { Camera, ChevronLeft, ChevronRight, Flower2, ImagePlus, Sparkles, Stars } from 'lucide-react'
import { AlbumImage } from '../components/scrapbook/AlbumImage'
import { PhotoLightbox } from '../components/scrapbook/PhotoLightbox'
import { GroupAlbum } from '../components/scrapbook/GroupAlbum'
import { Character } from '../components/characters/Character'
import { Mascot } from '../components/mascots/Mascot'
import { celebration, displayName } from '../data/celebration.config'
import { initialMemories } from '../data/assets.manifest'
import type { MemoryPhoto, SceneProps } from '../data/types'
import './memories.css'

const illustratedPages = [
  { id: 'cafe', src: '/assets/photos/memories/memory-01.svg', caption: 'Hai ly, một bàn nhỏ', twist: 'album-print-cafe' },
  { id: 'garden', src: '/assets/photos/memories/memory-03.svg', caption: 'Gửi một chút màu trời', twist: 'album-print-garden' },
  { id: 'camera', src: '/assets/photos/memories/memory-02.svg', caption: 'Cất niềm vui vào khung hình', twist: 'album-print-camera' },
]
const fallback = '/assets/photos/memories/memory-02.svg'
const pageSize = 6

function visibleMemories(preview: boolean) {
  const { hideUnusedPhotoSlots, showIllustratedFallbacks } = celebration.presentation
  return celebration.memories
    .filter((entry) => entry.visible && entry.src.trim() && (
      !entry.placeholder || preview || (!hideUnusedPhotoSlots && showIllustratedFallbacks)
    ))
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
}

function visiblePortraits(preview: boolean) {
  return celebration.friends
    .map((friend) => ({ friend, src: friend.portraitAsset || (preview ? friend.portraitPlaceholder : '') }))
    .filter(({ src }) => src.trim())
}

function IllustratedSpread({ active, reducedMotion, playSound }: Pick<SceneProps, 'active' | 'reducedMotion' | 'playSound'>) {
  const [sticker, setSticker] = useState(false)
  const [peek, setPeek] = useState<'strawberry' | 'lavender'>()
  const interactive = celebration.presentation.enableCharacterInteractions

  return (
    <div className="album-spread">
      <div className="album-note">
        <div className="album-notecard">
          <span className="album-tape" aria-hidden="true" />
          <Flower2 aria-hidden="true" size={29} />
          <p>Những kỷ niệm đẹp luôn có cách ở lại.</p>
          <span>Cảm ơn vì đã là một phần của những ngày tháng thật đẹp.</span>
        </div>
        <div className="album-friends">
          {celebration.friends.map((friend) => (
            <div className="album-friend" key={friend.id}>
              {peek === friend.id && interactive && friend.dialogue.at(0) && (
                <div className="album-bubble" role="status">{friend.dialogue.at(0)}</div>
              )}
              <Character
                kind={friend.id}
                active={active && !reducedMotion}
                action={peek === friend.id ? 'wave' : friend.id === 'strawberry' ? 'photo' : 'flowers'}
                label={displayName(friend)}
                onClick={interactive ? () => { playSound('pop'); setPeek(peek === friend.id ? undefined : friend.id) } : undefined}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="album-prints">
        {illustratedPages.map((print) => (
          <figure className={'album-print ' + print.twist} key={print.id}>
            <img src={print.src} alt={print.caption} width={1200} height={900} loading="lazy" decoding="async" />
            <figcaption>{print.caption}</figcaption>
          </figure>
        ))}
        <button
          className="album-sticker"
          type="button"
          data-bloom={sticker}
          aria-label={sticker ? 'Khép bông hoa' : 'Làm nở bông hoa'}
          aria-pressed={sticker}
          onClick={() => { playSound(sticker ? 'pop' : 'spark'); setSticker(!sticker) }}
        >
          <Flower2 aria-hidden="true" />
          <Sparkles aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

function PhotoSpread({ photos, preview }: { photos: MemoryPhoto[]; preview: boolean }) {
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<number>()
  const opener = useRef<HTMLButtonElement | null>(null)
  const categories = [...new Set(photos.map(({ category }) => category).filter((value): value is string => Boolean(value)))]
  const filtered = category ? photos.filter((photo) => photo.category === category) : photos
  const pageCount = Math.ceil(filtered.length / pageSize)
  const photosOnPage = filtered.slice(page * pageSize, (page + 1) * pageSize)

  function closePhoto() {
    setSelected(undefined)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }

  return (
    <div className="album-gallery">
      {categories.length > 1 && (
        <div className="album-filters" aria-label="Lọc ảnh theo chủ đề">
          {['', ...categories].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === category}
              onClick={() => { setCategory(value); setPage(0) }}
            >
              {value || 'Tất cả'}
            </button>
          ))}
        </div>
      )}
      <div key={category + '-' + page} className="album-photo-grid" data-count={photosOnPage.length}>
        {photosOnPage.map((photo) => (
          <figure key={photo.id} className="album-polaroid">
            <button
              type="button"
              className="album-photo-button"
              style={{ aspectRatio: photo.aspectRatio || '4 / 3' }}
              aria-label={photo.caption ? 'Mở ảnh ' + photo.caption : 'Mở ảnh kỷ niệm'}
              onClick={(event) => {
                opener.current = event.currentTarget
                setSelected(filtered.indexOf(photo))
              }}
            >
              <AlbumImage src={photo.src} fallback={fallback} loading="lazy" alt={photo.caption || 'Ảnh kỷ niệm'} />
              {preview && photo.placeholder && celebration.presentation.showPlaceholderLabels && (
                <span className="album-preview-label">Ảnh minh họa</span>
              )}
            </button>
            {(photo.caption || photo.date) && (
              <figcaption>
                {photo.caption && <span>{photo.caption}</span>}
                {photo.date && <time>{photo.date}</time>}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
      {pageCount > 1 && (
        <nav className="album-page-controls" aria-label="Trang album">
          <button className="album-icon-button" disabled={page === 0} type="button" aria-label="Trang trước" onClick={() => setPage(page - 1)}>
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <span aria-live="polite">Trang {page + 1} / {pageCount}</span>
          <button className="album-icon-button" disabled={page + 1 >= pageCount} type="button" aria-label="Trang sau" onClick={() => setPage(page + 1)}>
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </nav>
      )}
      {selected !== undefined && (
        <PhotoLightbox photos={filtered} index={selected} onChange={setSelected} onClose={closePhoto} fallback={fallback} />
      )}
    </div>
  )
}

export default function MemoriesScene({ active, reducedMotion, playSound }: SceneProps) {
  const preview = celebration.presentation.mode === 'development-preview'
  const photos = visibleMemories(preview)
  const portraits = visiblePortraits(preview)
  const groupConfig = celebration.groupAlbum
  const realGroupPhotos = groupConfig.photos
    .filter((photo) => photo.visible && !photo.placeholder && photo.src.trim())
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
  const useGroupPreview = realGroupPhotos.length === 0 && groupConfig.showPreview
  const groupPhotos = useGroupPreview ? initialMemories : realGroupPhotos
  const [mascotAwake, setMascotAwake] = useState(false)
  const interactive = celebration.presentation.enableCharacterInteractions

  return (
    <section className="memory-scene" data-motion={active && !reducedMotion ? 'on' : 'off'} aria-labelledby="memories-title">
      <div className="album-marquee">
        <span aria-hidden="true" />
        <Camera aria-hidden="true" size={18} />
        <span className="album-eyebrow">The Little Moments</span>
        <span aria-hidden="true" />
      </div>
      <header className="album-header">
        <Stars className="album-header-sparkle" aria-hidden="true" />
        <h2 id="memories-title">Những khoảnh khắc nhỏ,<br className="album-desktop-break" /> những kỷ niệm lớn.</h2>
        <p>Đôi khi, những điều đáng nhớ nhất lại là những khoảnh khắc rất bình thường.</p>
      </header>
      <div className="album-paper">
        {portraits.length > 0 && (
          <div className="album-portraits">
            {portraits.map(({ friend, src }) => (
              <figure key={friend.id} className="album-polaroid">
                <AlbumImage src={src} fallback={friend.characterAsset} loading="lazy" alt={'Chân dung ' + displayName(friend)} width={800} height={1000} />
                <figcaption>{displayName(friend)}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {photos.length > 0 ? <PhotoSpread photos={photos} preview={preview} /> : (
          celebration.presentation.showIllustratedFallbacks && <IllustratedSpread active={active} reducedMotion={reducedMotion} playSound={playSound} />
        )}
      </div>
      {groupPhotos.length > 0 && (
        <GroupAlbum title={groupConfig.title} photos={groupPhotos} preview={useGroupPreview} fallback={fallback} />
      )}
      <aside className="album-future">
        <div className="album-future-icon"><ImagePlus size={35} aria-hidden="true" /></div>
        <div>
          <h3>Những kỷ niệm đang chờ được viết tiếp</h3>
          <p>Vẫn còn rất nhiều khoảnh khắc đáng nhớ đang chờ phía trước. Những trang tiếp theo, mình sẽ cùng viết tiếp nhé!</p>
        </div>
        <Mascot
          kind="mochi"
          className="album-future-mascot"
          active={active && !reducedMotion}
          action={mascotAwake ? 'wake' : 'sleep'}
          label={mascotAwake ? 'Mochi đang thức' : 'Đánh thức mèo Mochi'}
          onClick={interactive ? () => { playSound(mascotAwake ? 'sleepy' : 'meow'); setMascotAwake(!mascotAwake) } : undefined}
        />
      </aside>
    </section>
  )
}
