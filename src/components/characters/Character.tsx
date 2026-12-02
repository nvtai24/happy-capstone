import { useState } from 'react'
import { celebration, displayName } from '../../data/celebration.config'
import { CharacterArt } from './CharacterArt'
import type { CharacterProps } from './CharacterArt'
import './characters.css'

export type { CharacterAction } from './CharacterArt'

export function Character({
  kind, action = 'idle', animationKey, className, onClick, label, facing, active = true, outfit, look,
}: CharacterProps) {
  const [missing, setMissing] = useState(false)
  const index = kind === 'strawberry' ? 0 : 1
  const friend = celebration.friends[index]
  const name = displayName(friend)
  const defaultPath = index === 0 ? '/assets/characters/friend-01.svg' : '/assets/characters/friend-02.svg'
  const override = friend.characterAsset !== defaultPath && friend.characterAsset && !missing
  const art = override
    ? <img className="character-override" src={friend.characterAsset} width="240" height="285" alt="" onError={() => setMissing(true)} />
    : <CharacterArt key={animationKey} kind={kind} action={action} outfit={outfit} facing={facing} look={look} />
  const props = {
    className: ['cartoon-character', className].filter(Boolean).join(' '),
    'data-kind': kind,
    'data-action': action,
    'data-active': active,
    'data-mirrored': facing != null && facing !== (kind === 'strawberry' ? 'right' : 'left'),
  }

  return onClick
    ? <button {...props} type="button" aria-label={label ?? `Tương tác với ${name}`} onClick={onClick}>{art}</button>
    : <div {...props} role="img" aria-label={label ?? name}>{art}</div>
}
