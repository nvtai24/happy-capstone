import { useLayoutEffect, useRef } from 'react'
import type { AnimationEventHandler } from 'react'
import { Heart, Moon } from 'lucide-react'
import { Flower, Spark, StampArt } from '../components/illustrations/TheaterArt'
import { MascotArt } from '../components/mascots/MascotArt'

const fireflies = [[13, 41], [23, 66], [32, 30], [40, 72], [46, 28], [57, 38], [65, 67], [73, 33], [81, 57], [91, 43]]

function PreviewDrape({ side, onAnimationEnd }: {
  side: 'left' | 'right'
  onAnimationEnd?: AnimationEventHandler<HTMLDivElement>
}) {
  const left = side === 'left'
  return <div className={`preview-drape preview-drape-${side}`} onAnimationEnd={onAnimationEnd}>
    <div className="preview-valance"/>
    <div className="preview-seam"/>
    <div className="preview-hem"/>
    <svg className="preview-tassel" viewBox="0 0 38 128" fill="none">
      <path d="M19 0c-7 18 7 31 0 64" stroke="#8c5c60" strokeWidth="4"/>
      <path d="M18 0c-7 18 7 31 0 64" stroke="#f9d99b" strokeWidth="2"/>
      <Spark x={19} y={74} size={13} color="#ffe9a7"/>
      <path d="M19 85v7m-9 31 3-24q1-7 6-7t6 7l3 24q-9 5-18 0Z" fill="#edbb77" stroke="#90684e" strokeWidth="1.5"/>
      <path d="m16 102-2 19m5-21v23m3-21 2 19" stroke="#ffe5a3" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
    {left ? <div className="preview-sticker preview-stamp"><StampArt/></div> : <div className="preview-sticker preview-moon"><Moon size="100%" fill="#ffe4a7" stroke="#a27651" strokeWidth={1.2}/></div>}
    <div className="preview-sticker preview-mascot-sticker">
      <MascotArt kind={left ? 'bubu' : 'momo'}/>
    </div>
    <svg className="preview-sticker preview-flower-sticker" viewBox="0 0 94 108">
      <Flower x={34} y={35} scale={.85} color={left ? '#d8c4f2' : '#f6acba'}/>
      <Flower x={62} y={19} scale={.58} color="#ffe09e"/>
      <Spark x={79} y={58} size={9} color="#fff3d1"/>
    </svg>
    <Heart className="preview-sticker preview-heart" fill={left ? '#ffe1e9' : '#efbbd3'} stroke="#9f627d" strokeWidth={1.2}/>
    <svg className="preview-sticker preview-drape-sparks" viewBox="0 0 100 68">
      <Spark x={24} y={38} size={18}/>
      <Spark x={62} y={19} size={12} color="#fff3d4"/>
      <Spark x={80} y={49} size={8} color={left ? '#e8d4ff' : '#ffd0de'}/>
    </svg>
  </div>
}

export function OpeningPreview({ onFinish, onStart }: {
  onFinish: () => void
  onStart: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return <dialog className="opening-preview" ref={dialogRef} aria-label="Hoạt ảnh mở màn" onCancel={(event) => {
    event.preventDefault()
    onFinish()
  }}>
    <div aria-hidden="true">
      <div className="preview-veil"/>
      <PreviewDrape side="left"/>
      <PreviewDrape side="right" onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onFinish()
      }}/>
      <div className="preview-fireflies" onAnimationStart={(event) => {
        if (event.target === event.currentTarget) onStart()
      }}>
        {fireflies.map(([left, top], index) => (
          <span key={left} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${120 + (index % 4) * 105}ms` }}/>
        ))}
      </div>
      <div className="preview-mochi"><MascotArt kind="mochi" action="wake"/></div>
      <svg className="preview-paw" viewBox="0 0 88 42" fill="none">
        <path d="M3 38Q8 24 30 19L52 10Q54 4 60 4Q65 1 70 5Q76 3 80 8Q87 11 84 18Q81 24 72 25L51 27Q36 36 26 40Z" fill="#f9e6c9" stroke="#88614f" strokeWidth="2" strokeLinejoin="round"/>
        <path d="m59 6 4 5m7-5 3 5m7-2 1 4m-47 7 4 5m3-8 4 5" stroke="#b99173" strokeWidth="1.8" strokeLinecap="round"/>
        <ellipse cx="71" cy="18" rx="6" ry="3.5" transform="rotate(-10 71 18)" fill="#eda6a8"/>
      </svg>
      <div className="preview-glow"/>
      <div className="preview-tap-ring"/>
      <svg className="preview-burst" viewBox="0 0 620 460" fill="none">
        <g className="preview-trails" stroke="#fff0c6" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 9">
          <path d="M290 221C237 240 200 123 99 137M328 218c55-93 116-84 182-134M328 241c75 7 132 114 235 87M286 240c-77 11-95 105-176 111"/>
        </g>
        <Spark x={98} y={137} size={17} color="#ffe6a1"/>
        <Spark x={191} y={77} size={11} color="#f7d8ed"/>
        <Spark x={305} y={49} size={19} color="#fff4ca"/>
        <Spark x={510} y={84} size={20} color="#ffe6a1"/>
        <Spark x={461} y={176} size={13} color="#f7d8ed"/>
        <Spark x={563} y={328} size={15} color="#fff4ca"/>
        <Spark x={434} y={344} size={11} color="#e2d4ff"/>
        <Spark x={110} y={351} size={16} color="#fff4ca"/>
        <Spark x={172} y={253} size={9} color="#ffe6a1"/>
        <Heart x={133} y={87} size={24} fill="#ffd1e6" stroke="#ad6886" strokeWidth={1.35}/>
        <Heart x={385} y={81} size={25} fill="#f8c3de" stroke="#ad6886" strokeWidth={1.35}/>
        <Heart x={481} y={264} size={21} fill="#ffc9d7" stroke="#ad6886" strokeWidth={1.35}/>
        <Heart x={210} y={312} size={20} fill="#ffd1e6" stroke="#ad6886" strokeWidth={1.35}/>
        <g strokeLinecap="round" strokeWidth="5">
          <path d="m77 224 7-8m137-25 5 5m239-79 7-5m-90 211 3 8" stroke="#ffd4e4"/>
          <path d="m126 279 8 4m112-215 4 8m264 71 9 4m-40 239 5-6" stroke="#dfd7ff"/>
          <path d="m155 142 6-7m154 206 9 6m243-166 3 7m-387 195 8 1" stroke="#ffebb3"/>
        </g>
        <circle cx="139" cy="181" r="3.5" fill="#fff4ca"/><circle cx="245" cy="125" r="4" fill="#fff4ca"/>
        <circle cx="548" cy="215" r="5" fill="#fff4ca"/><circle cx="510" cy="287" r="3.5" fill="#fff4ca"/>
        <circle cx="270" cy="383" r="5" fill="#fff4ca"/><circle cx="63" cy="274" r="4" fill="#fff4ca"/>
      </svg>
      <div className="preview-star">
        <MascotArt kind="pipi"/>
        <svg className="preview-sparks" viewBox="0 0 160 145">
          <Spark x={29} y={37} size={12}/><Spark x={130} y={27} size={10}/><Spark x={135} y={82} size={8}/>
        </svg>
      </div>
    </div>
  </dialog>
}
