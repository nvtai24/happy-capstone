import { useEffect, useRef, useState } from 'react'
import { Camera, PartyPopper, Music2, X, Flower2, SkipForward } from 'lucide-react'
import { Character } from '../components/characters/Character'
import { Mascot } from '../components/mascots/Mascot'
import { Spark, TheaterArt } from '../components/illustrations/TheaterArt'
import { celebration, displayName } from '../data/celebration.config'
import type { CSSProperties } from 'react'
import type { FriendProfile, SceneProps } from '../data/types'
import { useCartoonActions } from '../hooks/useCartoonActions'

function Portrait({ friend }: { friend: FriendProfile }) {
  const path = friend.portraitAsset || (celebration.presentation.mode === 'development-preview' ? friend.portraitPlaceholder : '')
  const [broken, setBroken] = useState(false)
  return path && !broken ? <img className="friend-portrait" src={path} loading="lazy" onError={() => setBroken(true)} alt={displayName(friend)}/> : null
}

export default function CelebrationScene({ active, reducedMotion, playSound }: SceneProps) {
  const { friends, sharedMessage, presentation } = celebration
  const [sequence, setSequence] = useState('idle')
  const [replay, setReplay] = useState(0)
  const [impact, setImpact] = useState(false)
  const [flash, setFlash] = useState(false)
  const [talk, setTalk] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const played = useRef(false)
  const cardTimer = useRef<number | undefined>(undefined)
  const play = useCartoonActions(active, reducedMotion)
  function confetti() {
    if (reducedMotion) return
    void import('canvas-confetti').then(({ default: burst }) => burst({
      particleCount: 85, spread: 92, startVelocity: 37, gravity: .85, ticks: 125,
      colors: Object.values(celebration.theme).slice(0, 7), origin: { y: .65 }, disableForReducedMotion: true,
    }))
  }
  function run(withSound = false) {
    play.clear()
    window.clearTimeout(cardTimer.current)
    setFlash(false)
    setTalk('')
    setImpact(false)
    setSequence('running')
    setReplay((value) => value + 1)
    if (reducedMotion) {
      if (withSound) playSound('clap')
      play.pose('flowers')
      setSequence('bouquets')
      setImpact(true)
      play.later(1100, () => setImpact(false))
      return
    }
    play.pose('run')
    play.later(670, () => { setSequence('meeting'); play.pose('high-five') })
    play.later(1090, () => { if (withSound) playSound('clap'); setImpact(true); setSequence('snap') })
    play.later(1490, () => { if (withSound) playSound('jump'); setSequence('jumping'); play.pose('jump'); confetti() })
    play.later(2210, () => { setImpact(false); setSequence('bouquets'); play.pose('flowers') })
    play.later(4510, () => { setSequence('idle'); play.pose('idle') })
  }
  useEffect(() => {
    if (!active) {
      window.clearTimeout(cardTimer.current)
      setSequence('idle')
      setImpact(false)
      setFlash(false)
      return
    }
    if (!played.current) {
      played.current = true
      run()
    }
    return () => window.clearTimeout(cardTimer.current)
  }, [active])
  function photo() {
    playSound('shutter')
    setSequence('idle')
    setImpact(false)
    setTalk('')
    play.play('photo', 'blush', 2400)
    window.clearTimeout(cardTimer.current)
    setFlash(!reducedMotion)
    cardTimer.current = window.setTimeout(() => {
      setFlash(false)
      if (!dialog.current?.open) dialog.current?.showModal()
    }, reducedMotion ? 0 : 260)
  }
  function dance() {
    playSound('dance')
    setSequence('idle')
    setImpact(false)
    setTalk('')
    play.play('dance', 'dance', 2600)
  }
  function say(index: number) {
    playSound('pop')
    setSequence('idle')
    setImpact(false)
    const lines = friends[index].dialogue
    if (lines.length) setTalk(lines[Math.floor(Math.random() * lines.length)])
    play.play(index === 0 ? 'wave' : 'blush', index === 1 ? 'wave' : 'blush')
    play.later(2700, () => setTalk(''))
  }
  return <div className="celebration-shell scene-shell">
    <header className="scene-heading">
      <span className="scene-kicker"><PartyPopper size={15}/> YOU DID IT!</span>
      <h2 className="scene-title" id="celebration-title">Chúc mừng <em>hai cô gái!</em></h2>
      <p className="celebration-lead">Hai cậu làm được rồi!</p>
      <p>Chính thức bảo vệ đồ án thành công! {sharedMessage}</p>
    </header>
    <div className={`garden-window garden-${sequence}`}>
      <TheaterArt garden/>
      <div className="garden-banner"><Flower2 size={17}/> HAI CẬU LÀM ĐƯỢC RỒI! <Flower2 size={17}/></div>
      <div className="garden-balloon left" aria-hidden="true"/><div className="garden-balloon right" aria-hidden="true"/>
      <div className="garden-cast" key={replay}>
        {friends.map((friend, index) => <div className={`garden-friend garden-friend-${index}`} key={friend.id}>
          <Character animationKey={play.moment} kind={friend.id} action={play.actions[index]} active={active && !reducedMotion} outfit="party" label={displayName(friend)} onClick={presentation.enableCharacterInteractions ? () => say(index) : undefined}/>
          <div className="garden-name" title={friend.description || undefined} style={{ '--friend-color': friend.themeColor } as CSSProperties}><Portrait friend={friend}/><span>{displayName(friend)}</span></div>
        </div>)}
      </div>
      {impact && <svg className="high-five-spark" viewBox="0 0 140 120" aria-hidden="true"><Spark x={68} y={59} size={34}/><Spark x={28} y={32} size={11}/><Spark x={114} y={84} size={14}/></svg>}
      <Mascot kind="bubu" active={active && !reducedMotion} className="garden-bubu" action={sequence === 'bouquets' ? 'flowers' : 'hop'}/>
      <Mascot kind="momo" active={active && !reducedMotion} className="garden-momo" action={sequence === 'snap' || flash ? 'photo' : 'idle'} label="Momo chụp ảnh" onClick={presentation.enableCharacterInteractions ? photo : undefined}/>
      <Mascot kind="mochi" active={active && !reducedMotion} className="garden-mochi" action={sequence === 'jumping' ? 'wake' : 'sleep'}/>
      {talk && <span className="speech garden-speech" role="status">{talk}</span>}
      {flash && <div className="camera-flash" aria-hidden="true"/>}
    </div>
        <div className="scene-buttons">
      {['running', 'meeting', 'snap', 'jumping'].includes(sequence) && <button className="round-control celebration-skip" title="Bỏ qua đoạn hoạt hình" aria-label="Bỏ qua đoạn hoạt hình" onClick={() => {
        play.clear()
        play.pose('flowers')
        setImpact(false)
        setSequence('bouquets')
      }}><SkipForward size={17}/></button>}
      <button className="button button-primary" onClick={() => run(true)}><PartyPopper size={17}/> Ăn mừng thêm lần nữa!</button>
      <button className="button button-quiet" onClick={dance}><Music2 size={17}/> Cho hai bạn nhảy một điệu!</button>
      <button className="button button-quiet" onClick={photo}><Camera size={17}/> Chụp một tấm kỷ niệm!</button>
    </div>
    <dialog className="polaroid-dialog" ref={dialog} aria-labelledby="polaroid-title" onClick={(event) => { if (event.target === dialog.current) dialog.current?.close() }}>
      <div className="polaroid-sheet">
        <button className="round-control polaroid-close" aria-label="Đóng ảnh kỷ niệm" onClick={() => dialog.current?.close()}><X size={20}/></button>
        <div className="polaroid-picture"><TheaterArt garden/><div><Character kind="strawberry" action="blush" outfit="party" active={false}/><Character kind="lavender" action="blush" outfit="party" active={false}/></div></div>
        <h3 id="polaroid-title">{celebration.postcardHeadline}</h3>
      </div>
    </dialog>
  </div>
}
