import { useEffect, useRef, useState } from 'react'
import { Coffee, CakeSlice, Flower2, Moon, MessageCircle, Sun } from 'lucide-react'
import { Character } from '../components/characters/Character'
import { Mascot } from '../components/mascots/Mascot'
import { Flower, Spark } from '../components/illustrations/TheaterArt'
import { celebration, displayName } from '../data/celebration.config'
import type { SceneProps } from '../data/types'
import { useCartoonActions } from '../hooks/useCartoonActions'
import type { CharacterAction } from '../components/characters/Character'

function LivingRoom() {
  return <svg className="living-art" viewBox="0 0 850 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="850" height="440" fill="#f8e7d2"/>
    <path d="M0 0h850v321H0Z" fill="#f6e8d4"/>
    <path d="M0 322h850v118H0Z" fill="#dfbda6"/>
    <g fill="none" stroke="#b98c76" opacity=".48" strokeWidth="2"><path d="M0 347h850M0 379h850M0 418h850M37 322l-32 118m189-118-21 118m186-118-8 118m160-118 8 118m168-118 23 118m153-118 32 118"/></g>
    <g stroke="#926a57" strokeWidth="3" strokeLinejoin="round">
      <path d="M70 219V102a66 66 0 0 1 132 0v117Z" fill="#fff8e4"/>
      <path d="M79 210V103a57 57 0 0 1 114 0v107Z" fill="#d4e5dd"/>
      <path d="M79 174q14-18 25-12 13-22 24 1 17-3 29 10Z" fill="#fff8e4" stroke="none"/><circle cx="153" cy="103" r="27" fill="#fbda82" stroke="none"/>
      <path d="M136 48v167m-60-86h120" fill="none"/><path d="M59 219h155v10H59Z" fill="#d6ac87"/>
      <path d="M639 51l-4 111 109 4 4-111Z" fill="#be9272"/><path d="M649 62l-3 90 86 3 3-90Z" fill="#fff5df"/>
      <path d="M648 139q35-23 84-22v36l-86-3Z" fill="#bcc897" stroke="none"/><path d="M686 117q-16-15-21-6-6 12 20 23 24-12 21-23-6-10-20 6Z" fill="#df9a9f" stroke="none"/>
      <path d="M232 157q21-22 112-18l167-2q88 0 101 25l17 115H209Z" fill="#a9bc92"/>
      <path d="M240 170q27-21 176-14v102H228Zm177-14q144-5 184 15l12 88H416Z" fill="#c9d7a9"/>
      <path d="M207 273h427l-4 65H213Z" fill="#9caf88"/>
      <path d="M200 251q-41-37-64-11-14 18 6 59l19 34h74l-14-75Z" fill="#bccb9e"/>
      <path d="M631 248q34-32 61-10 13 16-6 55l-20 40h-76l14-75Z" fill="#bccb9e"/>
      <path d="M225 274q52-22 196-10 132-11 183 11l-12 37H236Z" fill="#d5dfba"/>
      <path d="M192 333h19l-8 25h-22Zm437 0h20l12 25h-23Z" fill="#ae795c"/>
      <path d="M237 190q24-15 64 11l-18 52q-48-5-60-26Z" fill="#edaeae"/>
      <path d="M546 202q29-30 66-15l6 46q-18 18-52 17Z" fill="#ecd397"/>
    </g>
    <ellipse cx="425" cy="393" rx="257" ry="33" fill="#eab6ac" stroke="#b88380" strokeWidth="2" strokeDasharray="5 4"/>
    <g stroke="#926a57" strokeWidth="3" strokeLinejoin="round">
      <path d="M355 366l-13 67h15l22-65m98-2 16 67h-15l-22-65" fill="#ad795e"/>
      <ellipse cx="418" cy="364" rx="116" ry="22" fill="#eec3a0"/>
      <path d="M734 299h83v12h-83Zm10 12h60v60h-60Z" fill="#c89a76"/>
      <path d="M744 252h61q8 0 8 9v34h-77v-35q0-8 8-8Z" fill="#dcaa95"/>
      <path d="M743 261h47v26h-47Z" fill="#bdccc0"/><path d="M767 253l-10-13m14 13 10-12"/>
    </g>
    <Flower x={109} y={276} scale={1.14} color="#e3aed7"/><Flower x={132} y={294} scale={.74} color="#f4b8b6"/>
    <path d="M93 325h47l-9 31H102Z" fill="#d4a78b" stroke="#926a57" strokeWidth="2"/>
    <Spark x={265} y={81} size={10}/><Spark x={601} y={98} size={12}/>
  </svg>
}

function SnackArt({ cake }: { cake?: boolean }) {
  return <svg viewBox="0 0 88 84" aria-hidden="true">
    <g stroke="#79564b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {cake ? <>
        <ellipse cx="45" cy="67" rx="36" ry="9" fill="#f8eedc"/>
        <path d="m20 39 39-19 10 8 4 35-52-2Z" fill="#f7d3a2"/>
        <path d="m21 48 49 1m-48 7 49 1" stroke="#cd7d92"/>
        <path d="m20 39 39-19 10 8 1 14q-8 3-12-2-8 9-15 0-12 7-16 0-5 3-7-1Z" fill="#fff3dd"/>
        <path d="M48 25q-9-4-8-12 7-4 14 3 4-5 10-1 1 7-9 12Z" fill="#e98aa0"/>
      </> : <>
        <ellipse cx="43" cy="73" rx="29" ry="6" fill="#e3b8a0"/>
        <path d="m43 30 5-23 11 1" stroke="#a587b6" strokeWidth="5"/>
        <path d="m24 26 5 42q12 9 28 0l5-42" fill="#efc590"/>
        <path d="M22 26q20-7 42 0l-2 6q-21 6-38 0Z" fill="#fff1db"/>
        <path d="M34 60h.1m7 4h.1m9-4h.1m-2 9h.1" strokeWidth="4.5"/>
        <path d="M30 44h7m-6 8h4" stroke="#fff1db" strokeWidth="3"/>
      </>}
    </g>
  </svg>
}

export default function CozyRestScene({ active, reducedMotion, playSound }: SceneProps) {
  const play = useCartoonActions(active, reducedMotion)
  const [line, setLine] = useState(-1)
  const introduced = useRef(false)
  const [bloom, setBloom] = useState(false)
  const [catAwake, setCatAwake] = useState(false)
  const [dialogueRun, setDialogueRun] = useState(0)
  const [talk, setTalk] = useState('')
  const interact = celebration.presentation.enableCharacterInteractions
  useEffect(() => {
    if (!active) return
    if (!introduced.current && !reducedMotion) {
      introduced.current = true
      setDialogueRun(1)
    }
    const timer = window.setTimeout(() => play.pose('sit', 'sleep'), 19000)
    return () => window.clearTimeout(timer)
  }, [active, dialogueRun])
  useEffect(() => {
    if (!active || !dialogueRun) return
    const lines = celebration.cozyDialogue
    const timers = lines.map((text, index) => window.setTimeout(() => {
      setLine(index)
      setTalk(text)
      play.pose(index % 2 ? 'sit' : 'wave', index % 2 ? 'blush' : 'sit')
    }, index * 2200))
    timers.push(window.setTimeout(() => { setLine(-1); setTalk(''); play.pose('blush', 'blush') }, lines.length * 2200))
    return () => timers.forEach(window.clearTimeout)
  }, [dialogueRun, active])
  function act(first: CharacterAction, second: CharacterAction) {
    playSound(first === 'drink' ? 'sip' : first === 'eat' ? 'bite' : second === 'sleep' ? 'sleepy' : 'pop')
    setDialogueRun(0)
    setTalk('')
    setLine(-1)
    play.play(first, second, 2300)
  }
  function toggleBloom() {
    playSound(bloom ? 'pop' : 'spark')
    setBloom(!bloom)
  }
  function quip(index: 0 | 1) {
    act(index === 0 ? 'blush' : 'sit', index === 1 ? 'blush' : 'sit')
    const dialogue = celebration.friends[index].dialogue
    setLine(index)
    setTalk(dialogue[Math.floor(Math.random() * dialogue.length)] || '')
    play.later(2900, () => setTalk(''))
  }
  return <div className="cozy-shell scene-shell">
    <header className="scene-heading">
      <span className="scene-kicker"><Sun size={15}/> MỘT CHÚT THẢNH THƠI</span>
      <h2 className="scene-title" id="cozy-title">Hôm nay được phép <em>nghỉ ngơi!</em></h2>
      <p>Không cần sửa slide. Không cần chạy deadline. Hôm nay chỉ cần vui thôi!</p>
    </header>
    <div className="living-window">
      <LivingRoom/>
      <div className="living-cast">
        {celebration.friends.map((friend, index) => <Character key={friend.id} animationKey={play.moment} kind={friend.id} outfit="cozy" action={play.actions[index] === 'idle' ? 'sit' : play.actions[index]} active={active && !reducedMotion} onClick={interact ? () => quip(index as 0 | 1) : undefined} label={displayName(friend)}/>)}
      </div>
      <Mascot kind="mochi" className="living-mochi" action={catAwake ? 'wake' : 'sleep'} active={active && !reducedMotion} onClick={interact ? () => { playSound(catAwake ? 'sleepy' : 'meow'); setCatAwake(!catAwake) } : undefined} label="Đánh thức Mochi"/>
      <Mascot kind="momo" className="living-momo" active={active && !reducedMotion}/>
      <div className="living-snacks">
        {interact ? <>
          <button type="button" aria-label="Chạm vào ly trà sữa" onClick={() => act('drink', 'drink')}><SnackArt/></button>
          <button type="button" aria-label="Chạm vào lát bánh" onClick={() => act('eat', 'blush')}><SnackArt cake/></button>
        </> : <><SnackArt/><SnackArt cake/></>}
      </div>
      {interact && <button className={`living-flower ${bloom ? 'is-blooming' : ''}`} onClick={toggleBloom} aria-label="Làm hoa nở" aria-pressed={bloom}><svg viewBox="0 0 75 85" aria-hidden="true"><Flower x={35} y={25} scale={1.05} color={bloom ? '#f298b1' : '#ecc3e3'}/>{bloom && <Spark x={60} y={15} size={8}/>}</svg></button>}
      {talk && <div role="status" className={`speech cozy-speech ${line % 2 ? 'speaker-right' : ''}`}>{talk}</div>}
    </div>
    <div className="scene-buttons">
      <button className="button button-quiet" onClick={() => act('drink', 'drink')}><Coffee size={17}/> Uống trà sữa</button>
      <button className="button button-quiet" onClick={() => act('eat', 'blush')}><CakeSlice size={17}/> Ăn một miếng bánh</button>
      <button className="button button-quiet" onClick={() => act('sit', 'sleep')}><Moon size={17}/> Nằm thêm một chút</button>
      <button className="button button-quiet" onClick={() => { playSound('pop'); setDialogueRun((value) => value + 1) }}><MessageCircle size={17}/> Nghe hai bạn trò chuyện</button>
      {interact && <button className="round-control" aria-label="Làm hoa nở" aria-pressed={bloom} onClick={toggleBloom}><Flower2 size={18}/></button>}
    </div>
  </div>
}
