import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { ArrowDown, Sparkles, SkipForward } from 'lucide-react'
import { div as MotionDiv } from 'motion/react-m'
import { Character } from '../components/characters/Character'
import { Mascot } from '../components/mascots/Mascot'
import { MascotArt } from '../components/mascots/MascotArt'
import { Curtains, Flower, Spark, StampArt, TheaterArt } from '../components/illustrations/TheaterArt'
import { celebration, displayName } from '../data/celebration.config'
import type { SceneProps } from '../data/types'
import { useCartoonActions } from '../hooks/useCartoonActions'
import './opening.css'

function OpeningPreview({ onFinish }: { onFinish: () => void }) {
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
    <div className="preview-veil" aria-hidden="true"/>
    <div className="preview-drape preview-drape-left" aria-hidden="true"/>
    <div className="preview-drape preview-drape-right" aria-hidden="true" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget) onFinish()
    }}/>
    <svg className="preview-paw" viewBox="0 0 88 42" fill="none" aria-hidden="true">
      <path d="M3 38Q8 24 30 19L52 10Q54 4 60 4Q65 1 70 5Q76 3 80 8Q87 11 84 18Q81 24 72 25L51 27Q36 36 26 40Z" fill="#f9e6c9" stroke="#88614f" strokeWidth="2" strokeLinejoin="round"/>
      <path d="m59 6 4 5m7-5 3 5m7-2 1 4m-47 7 4 5m3-8 4 5" stroke="#b99173" strokeWidth="1.8" strokeLinecap="round"/>
      <ellipse cx="71" cy="18" rx="6" ry="3.5" transform="rotate(-10 71 18)" fill="#eda6a8"/>
    </svg>
    <div className="preview-star" aria-hidden="true">
      <MascotArt kind="pipi"/>
      <svg className="preview-sparks" viewBox="0 0 160 145" aria-hidden="true">
        <Spark x={29} y={37} size={12}/><Spark x={130} y={27} size={10}/><Spark x={135} y={82} size={8}/>
      </svg>
    </div>
    <button type="button" className="preview-skip" onClick={onFinish}><SkipForward size={16} aria-hidden="true"/> Bỏ qua hoạt ảnh</button>
  </dialog>
}

export default function OpeningScene({ active, reducedMotion, goTo, playSound }: SceneProps) {
  const [previewing, setPreviewing] = useState(() => !reducedMotion && (!location.hash || location.hash === '#opening'))
  const [opening, setOpening] = useState(false)
  const [speech, setSpeech] = useState('')
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [catAwake, setCatAwake] = useState(false)
  const [starBounce, setStarBounce] = useState(false)
  const play = useCartoonActions(active, reducedMotion)
  const arrival = useRef<number | undefined>(undefined)
  const greeting = useRef<number | undefined>(undefined)
  const taps = useRef(0)
  const interact = celebration.presentation.enableCharacterInteractions
  useEffect(() => {
    if (!active) {
      setPreviewing(false)
      setOpening(false)
      setSpeech('')
      setCatAwake(false)
      return
    }
    if (previewing && !reducedMotion) {
      greeting.current = window.setTimeout(() => {
        setCatAwake(true)
        play.play('wave', 'wave')
      }, 1220)
    } else {
      play.play('wave', 'blush')
    }
    const idle = window.setTimeout(() => play.pose('idle', 'sleep'), 28000)
    return () => {
      window.clearTimeout(idle)
      window.clearTimeout(greeting.current)
      window.clearTimeout(arrival.current)
    }
  }, [active])
  useEffect(() => {
    if (reducedMotion) {
      window.clearTimeout(greeting.current)
      setPreviewing(false)
    }
  }, [reducedMotion])
  function track(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType === 'touch') return
    const frame = event.currentTarget.getBoundingClientRect()
    setLook({ x: ((event.clientX - frame.left) / frame.width - .5) * 2, y: ((event.clientY - frame.top) / frame.height - .5) * 2 })
  }
  function react(index: 0 | 1) {
    window.clearTimeout(greeting.current)
    const lines = celebration.friends[index].dialogue
    const line = lines.length ? lines[taps.current % lines.length] : ''
    taps.current += 1
    setSpeech(line)
    const reaction = (['wave', 'jump', 'dance', 'blush', 'walk'] as const)[taps.current % 5]
    playSound(reaction === 'jump' || reaction === 'dance' ? reaction : 'pop')
    play.play(index === 0 ? reaction : 'idle', index === 1 ? reaction : 'idle', 1450)
    play.later(2900, () => setSpeech(''))
  }
  function reveal() {
    if (opening) return
    window.clearTimeout(greeting.current)
    setPreviewing(false)
    playSound('spark')
    setOpening(true)
    setCatAwake(true)
    setSpeech('')
    play.play('run', 'run', 800)
    if (reducedMotion) goTo('celebration')
    else arrival.current = window.setTimeout(() => goTo('celebration'), 760)
  }
  function skip() {
    window.clearTimeout(greeting.current)
    window.clearTimeout(arrival.current)
    setPreviewing(false)
    setOpening(false)
    goTo('celebration')
  }
  const showPreview = active && previewing && !reducedMotion
  return <div className={`opening-sheet${showPreview ? ' previewing' : ''}`}>
    {showPreview && <OpeningPreview onFinish={() => setPreviewing(false)}/>}
    <div className="hero-shell">
      <div className="opening-copy">
        <span className="edition-label"><Sparkles size={14}/>{celebration.subtitle}</span>
        <h1 id="opening-title">{celebration.openingTitle.split('…')[0]}{celebration.openingTitle.includes('…') ? <><span className="hero-ellipsis">…</span><br/><em>{celebration.openingTitle.slice(celebration.openingTitle.indexOf('…') + 1).trim()}</em></> : null}</h1>
        <svg className="hand-underline" width="220" height="13" viewBox="0 0 220 13" aria-hidden="true"><path d="M3 8Q97-3 214 6M25 11Q122 5 192 10" stroke="#e5ad80" strokeWidth="2.3" fill="none" strokeLinecap="round"/></svg>
        <p>{celebration.openingMessage}</p>
        <button className="button button-primary reveal-button" onClick={reveal}><Sparkles size={18}/> Xem điều bất ngờ</button>
        <a className="open-skip" href="#celebration" onClick={(event) => { event.preventDefault(); skip() }}><SkipForward size={15}/> Bỏ qua mở màn</a>
      </div>
      <figure className={`stage-mount ${opening ? 'unveiling' : ''}`} onPointerMove={track} onPointerLeave={() => setLook({x: 0, y: 0})}>
        <span className="stage-tape" aria-hidden="true"/>
        <div className="stage-window">
          <MotionDiv className="stage-backdrop" animate={{ x: look.x * 3, y: look.y * 2 }} transition={{ type: 'spring', stiffness: 110, damping: 21 }}>
            <TheaterArt/>
          </MotionDiv>
          <div className="stage-sign" aria-hidden="true"><span>★</span> {celebration.title.toUpperCase()} <span>★</span></div>
          <div className="stage-cast">
            {celebration.friends.map((friend, index) => <div className={`stage-friend stage-friend-${index}`} key={friend.id}>
              <Character animationKey={play.moment} kind={friend.id} action={play.actions[index]} look={look} active={active && !reducedMotion} onClick={interact ? () => react(index as 0 | 1) : undefined} label={displayName(friend)}/>
            </div>)}
          </div>
          <Curtains/>
          <Mascot kind="mochi" className="stage-mochi" action={catAwake ? 'wake' : 'sleep'} active={active && !reducedMotion} onClick={interact ? () => { window.clearTimeout(greeting.current); playSound(catAwake ? 'sleepy' : 'meow'); setCatAwake(!catAwake) } : undefined} label={catAwake ? 'Ru Mochi ngủ' : 'Đánh thức Mochi'}/>
          {speech && <div className="speech stage-speech" role="status">{speech}</div>}
          <svg className="corner-flower" viewBox="0 0 110 105" aria-hidden="true"><Flower x={30} y={37} scale={1.13}/><Flower x={70} y={17} scale={.85} color="#d3b4eb"/><Flower x={67} y={54} scale={.72} color="#ffdfa0"/><Spark x={94} y={34} size={8}/></svg>
        </div>
        <figcaption><span aria-hidden="true">✧</span> Dành riêng cho hai nhân vật chính <span aria-hidden="true">✧</span></figcaption>
        {interact ? (
          <button type="button" className={`stage-stamp stamp-button ${starBounce ? 'stamp-bounce' : ''}`} aria-label="Chạm ngôi sao Pipi" onAnimationEnd={() => setStarBounce(false)} onClick={() => { playSound('spark'); setStarBounce(true) }}><StampArt/></button>
        ) : <span className="stage-stamp"><StampArt/></span>}
      </figure>
    </div>
    <div className="opening-bottom"><a href="#celebration" onClick={(event) => { event.preventDefault(); skip() }} aria-label="Cuộn xuống đến cảnh ăn mừng"><ArrowDown size={16}/></a></div>
  </div>
}
