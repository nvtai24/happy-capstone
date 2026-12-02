import { useState } from 'react'
import { MascotArt } from './MascotArt'
import type { MascotKind } from './MascotArt'
import './mascots.css'

interface MascotProps {
  kind: MascotKind
  className?: string
  onClick?: () => void
  label?: string
  active?: boolean
  action?: string
  interactive?: boolean
}

const names: Record<MascotKind, string> = {
  mochi: 'Mèo Mochi',
  bubu: 'Thỏ Bubu',
  pipi: 'Sao Pipi',
  momo: 'Gấu Momo',
}

const reactions: Record<MascotKind, [string, string]> = {
  mochi: ['wake', 'sleep'],
  bubu: ['hop', 'wave'],
  pipi: ['twinkle', 'cheer'],
  momo: ['photo', 'dance'],
}

export function Mascot({
  kind, className, onClick, label, active = true, action, interactive = false,
}: MascotProps) {
  const [taps, setTaps] = useState(0)
  const reaction = action ?? (taps ? reactions[kind][(taps - 1) % 2] : 'idle')
  const art = <MascotArt key={taps} kind={kind} action={reaction} />
  const props = {
    className: ['cartoon-mascot', className].filter(Boolean).join(' '),
    'data-mascot': kind,
    'data-action': reaction,
    'data-active': active,
  }

  if (onClick || interactive) {
    return (
      <button {...props} type="button" aria-label={label ?? `Tương tác với ${names[kind]}`} onClick={() => {
        setTaps((value) => value + 1)
        onClick?.()
      }}>{art}</button>
    )
  }

  return <div {...props} role="img" aria-label={label ?? names[kind]}>{art}</div>
}
