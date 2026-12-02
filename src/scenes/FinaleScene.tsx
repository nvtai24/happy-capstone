import { useEffect, useId, useRef, useState } from 'react'
import { BookOpen, Download, Mail, RotateCcw, Sparkles } from 'lucide-react'
import { celebration, displayName } from '../data/celebration.config'
import type { SceneProps } from '../data/types'
import { Character } from '../components/characters/Character'
import { Mascot } from '../components/mascots/Mascot'
import { downloadPostcard } from '../components/postcard/downloadPostcard'
import './finale.css'

const stars = [
  [6, 13, 7], [14, 28, 11], [22, 11, 9], [28, 35, 8], [36, 16, 12], [43, 31, 7],
  [49, 8, 8], [55, 20, 6], [60, 37, 6], [66, 12, 9], [74, 27, 11], [81, 11, 7],
  [87, 30, 7], [93, 17, 9], [96, 40, 11], [11, 43, 7], [40, 43, 7], [32, 49, 10],
] as const

function Moon({ smiling }: { smiling: boolean }) {
  return (
    <svg viewBox="0 0 156 156" aria-hidden="true">
      <path d="M96 15c-46-9-84 31-79 72 4 42 44 67 80 55 20-7 32-23 39-40-28 15-56 5-69-21-12-25 2-55 29-66Z" fill="#f7dca6" stroke="#d6af84" strokeWidth="2.5" />
      <path d="M28 71q5-22 23-38m-12 74q8 14 22 20" fill="none" stroke="#fff2c7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="42" cy="83" r="3.5" fill="#ecc287" />
      <circle cx="56" cy="113" r="6.5" fill="#ecc287" opacity=".8" />
      <circle cx="68" cy="127" r="2.4" fill="#ecc287" />
      <path d={smiling ? 'M72 111q6-6 11 1m10 0q7-6 12 1m-23 4q7 10 16 0' : 'M76 112v.1m23 0v.1m-17 6q5 7 12 0'} fill="none" stroke="#8d614b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M70 116h3m29 0h3" stroke="#eb9f9f" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  )
}

function Lantern({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 62" aria-hidden="true">
      <path d="M10 16q14-5 29 0l-3 35q-12 9-23 0Z" fill="#ffcf91" stroke="#bd8c76" strokeWidth="2" />
      <path d="M15 22q4-2 7-2l1 26q-5 0-6 2Z" fill="#ffebbe" opacity=".8" />
      <path d="M10 16q11 8 29 0M13 51q14-7 23 0M19 17q-1-8 6-8 6 0 6 8" fill="none" stroke="#a67f79" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="25" cy="49" rx="5" ry="2.5" fill="#ffefb1" />
    </svg>
  )
}

function Butterfly({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 40 30" aria-hidden="true">
      <path d="M19 16Q5 20 4 9 4-1 19 13 29 0 35 7q6 9-15 11Z" fill="#edc2d9" stroke="#a87589" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M19 16q-3-6-8-7m8 7q4-5 8-6m-8 4 1 11" fill="none" stroke="#a87589" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function Fireworks({ visible, reducedMotion }: { visible: boolean; reducedMotion: boolean }) {
  const burstId = useId()

  if (!visible) return null

  return (
    <svg className="finale-fireworks" data-static={reducedMotion} viewBox="0 0 340 155" aria-hidden="true">
      <defs>
        <g id={burstId}>
          <path d="M0-19V-48M10-16l18-26m-10 34 26-14M19 3l30 4M16 14l21 21M5 19l8 27m-17-27-8 26m-3-33-21 19m16-29-28-5m32-7-21-19m29 13-10-26" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <path d="m4-54 1-7m37 24 5-5m7 38 7-1m-13 40 5 3m-32 14 2 7m-52-14-5 6m-15-29-7 3m13-40-7-3m21-22-2-7" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
          <circle r="5" fill="currentColor" />
        </g>
      </defs>
      <g transform="translate(140 82)"><use href={'#' + burstId} className="finale-burst finale-burst--first" /></g>
      <g transform="translate(262 56) scale(.71)"><use href={'#' + burstId} className="finale-burst finale-burst--second" /></g>
      <g transform="translate(45 74) scale(.57)"><use href={'#' + burstId} className="finale-burst finale-burst--third" /></g>
    </svg>
  )
}

function FinalePhoto() {
  const { finalGroupPhoto, finalGroupPlaceholder, presentation } = celebration
  const source = finalGroupPhoto || (presentation.mode === 'development-preview' ? finalGroupPlaceholder : '')
  const [failedSource, setFailedSource] = useState('')

  if (!source || source === failedSource) return null

  const preview = !finalGroupPhoto
  return (
    <figure className="finale-photo">
      <img
        src={source}
        alt={preview ? 'Minh họa hai cô gái cùng ngắm trời sao' : 'Ảnh kỷ niệm của ' + celebration.friends.map(displayName).join(' và ')}
        loading="lazy"
        decoding="async"
        onError={() => setFailedSource(source)}
      />
      {preview && presentation.showPlaceholderLabels && <figcaption>Ảnh kỷ niệm sẽ được thêm sau.</figcaption>}
    </figure>
  )
}

export default function FinaleScene({ active, reducedMotion, goTo, playSound }: SceneProps) {
  const [night, setNight] = useState(false)
  const [firework, setFirework] = useState(0)
  const [celebrating, setCelebrating] = useState(false)
  const [waving, setWaving] = useState<'strawberry' | 'lavender' | null>(null)
  const [moonSmile, setMoonSmile] = useState(false)
  const [exportState, setExportState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle')
  const stage = useRef<HTMLDivElement>(null)
  const interactions = celebration.presentation.enableCharacterInteractions

  useEffect(() => {
    if (!active || reducedMotion) return
    const timer = window.setTimeout(() => setNight(true), 550)
    return () => window.clearTimeout(timer)
  }, [active, reducedMotion])

  useEffect(() => {
    if (!active || reducedMotion) return
    const timer = window.setTimeout(() => setFirework((previous) => previous || 1), 2400)
    return () => window.clearTimeout(timer)
  }, [active, reducedMotion])

  useEffect(() => {
    if (!celebrating) return
    const timer = window.setTimeout(() => setCelebrating(false), 1800)
    return () => window.clearTimeout(timer)
  }, [celebrating, firework])

  useEffect(() => {
    if (!waving) return
    const timer = window.setTimeout(() => setWaving(null), 1200)
    return () => window.clearTimeout(timer)
  }, [waving])

  function celebrate() {
    playSound('fireworks')
    setNight(true)
    setFirework((previous) => previous + 1)
    setCelebrating(true)
    stage.current?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  }

  async function savePostcard() {
    setExportState('busy')
    try {
      await downloadPostcard()
      setExportState('done')
    } catch {
      setExportState('error')
    }
  }

  return (
    <div className="finale-scene" data-night={night || reducedMotion} data-playing={active && !reducedMotion} data-celebrating={celebrating}>
      <div className="finale-stage" ref={stage}>
        <div className="finale-sky" aria-hidden="true">
          {stars.map(([left, top, size], index) => (
            <span key={left} className="finale-star" style={{ left: left + '%', top: top + '%', width: size, animationDelay: -(index / 3) + 's' }} />
          ))}
          <div className="finale-cloud finale-cloud--one" />
          <div className="finale-cloud finale-cloud--two" />
          <Lantern className="finale-lantern finale-lantern--first" />
          <Lantern className="finale-lantern finale-lantern--second" />
          <Lantern className="finale-lantern finale-lantern--third" />
        </div>
        <div className="finale-hill" aria-hidden="true" />
        <div className="finale-picture">
          {interactions ? (
            <button
              type="button"
              className="finale-moon"
              onClick={() => { playSound('spark'); setMoonSmile((previous) => !previous) }}
              aria-pressed={moonSmile}
              aria-label="Mỉm cười cùng mặt trăng"
            >
              <Moon smiling={moonSmile} />
            </button>
          ) : <span className="finale-moon"><Moon smiling={false} /></span>}
          <Fireworks
            key={firework}
            visible={firework > 0 && active && (!reducedMotion || celebrating)}
            reducedMotion={reducedMotion}
          />
          <Butterfly className="finale-butterfly finale-butterfly--first" />
          <Butterfly className="finale-butterfly finale-butterfly--second" />
          <div className="finale-petals" aria-hidden="true"><i /><i /><i /></div>
          <div className="finale-duo">
            {celebration.friends.map((friend) => (
              <Character
                key={friend.id}
                kind={friend.id}
                outfit="party"
                className={'finale-character finale-character--' + friend.id}
                action={waving === friend.id ? 'wave' : celebrating ? 'flowers' : 'sit'}
                facing={friend.id === 'strawberry' ? 'right' : 'left'}
                look={{ x: friend.id === 'strawberry' ? 1 : -1, y: -1 }}
                active={active && !reducedMotion}
                label={'Vẫy tay cùng ' + displayName(friend)}
                onClick={interactions ? () => { playSound('pop'); setWaving(friend.id) } : undefined}
              />
            ))}
            <img className="finale-bouquet finale-bouquet--first" src="/assets/illustrations/finale/bouquet.svg" alt="" loading="lazy" />
            <img className="finale-bouquet finale-bouquet--second" src="/assets/illustrations/finale/bouquet.svg" alt="" loading="lazy" />
            <Mascot kind="mochi" action="sleep" className="finale-mochi" active={active && !reducedMotion} />
          </div>
        </div>
        <header className="finale-copy">
          <p className="scene-kicker">Một ngày thật đáng nhớ</p>
          <h2 id="finale-title" className="scene-title">Chúc hai cậu<br className="finale-title-break" /> luôn tỏa sáng!</h2>
          <div className="finale-message">
            {celebration.finalMessage.map((paragraph, index) => (
              <p key={index} style={{ animationDelay: index * .15 + 's' }}>{paragraph}</p>
            ))}
          </div>
          <p className="finale-last-line">Congratulations, girls!</p>
        </header>
      </div>
      <div className="finale-keepsake">
        <FinalePhoto />
        {celebration.celebrationDate && <p className="finale-date">{celebration.celebrationDate}</p>}
        <div className="finale-actions">
          {celebration.presentation.enablePostcardDownload && (
            <button className="button finale-save" type="button" onClick={savePostcard} disabled={exportState === 'busy'}>
              <Download size={18} aria-hidden="true" />
              {exportState === 'busy' ? 'Đang chuẩn bị tấm thiệp…' : 'Lưu tấm thiệp kỷ niệm'}
            </button>
          )}
          <button className="button finale-replay" type="button" onClick={celebrate}>
            <Sparkles size={18} aria-hidden="true" />
            Ăn mừng thêm lần nữa
          </button>
        </div>
        <p className="finale-export-status" role="status">
          {exportState === 'done' && 'Tấm thiệp đã sẵn sàng để lưu.'}
          {exportState === 'error' && 'Chưa thể lưu tấm thiệp. Cậu thử lại nhé.'}
        </p>
        <nav className="finale-revisit" aria-label="Xem lại những trang đáng nhớ">
          <button type="button" onClick={() => goTo('memories')}><BookOpen size={16} aria-hidden="true" /> Xem lại những kỷ niệm</button>
          <button type="button" onClick={() => goTo('letters')}><Mail size={16} aria-hidden="true" /> Đọc lại lời chúc</button>
          <button type="button" onClick={() => goTo('opening')}><RotateCcw size={16} aria-hidden="true" /> Xem lại từ đầu</button>
        </nav>
      </div>
    </div>
  )
}
