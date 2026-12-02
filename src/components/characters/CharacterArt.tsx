import { useId } from 'react'
import type { CSSProperties } from 'react'

export type CharacterKind = 'strawberry' | 'lavender'
export type CharacterAction =
  | 'idle' | 'wave' | 'walk' | 'run' | 'jump' | 'dance' | 'blush' | 'sleep'
  | 'high-five' | 'flowers' | 'celebrate' | 'photo' | 'drink' | 'eat' | 'sit'

export interface CharacterProps {
  kind: CharacterKind
  action?: CharacterAction
  animationKey?: number
  className?: string
  onClick?: () => void
  label?: string
  facing?: 'left' | 'right'
  active?: boolean
  outfit?: 'everyday' | 'party' | 'cozy'
  look?: { x: number; y: number }
}

const tea = (
  <g className="character-snack-prop"><g transform="translate(22 2)">
    <path d="m116 177 4 32q10 5 19-1l4-31" fill="#edc294" />
    <path d="m131 181 6-25 7-3" fill="none" stroke="#aa7eac" />
    <path d="M114 175q16-6 31 0v5q-16 5-31 0Z" fill="#fff0d6" />
    <path d="M124 202h.1m5 3h.1m5-5h.1" strokeWidth="3.8" />
    <path d="M121 187q10 3 18 0" stroke="#fbe1c4" fill="none" strokeWidth="2" />
  </g></g>
)

const slice = (
  <g className="character-snack-prop"><g transform="translate(11 2)">
    <path d="m112 193 17-14 19 13-1 17h-35Z" fill="#f1bb94" />
    <path d="m111 192 18-13 21 13q-3 8-11 3-5 6-11 1-6 5-17 0Z" fill="#fff2e4" />
    <path d="M114 203h31" stroke="#df8197" />
    <path d="M125 181q-7-8 1-11 4-8 10-3 5 6-4 13-4 3-7 1Z" fill="#ed879e" />
    <path d="m130 168-2-5m2 5 5-5" stroke="#739276" />
  </g></g>
)

function Bouquet({ lavender }: { lavender: boolean }) {
  const petals = lavender ? '#cabcdf' : '#f5a9b0'
  return (
    <g className="character-bouquet">
      <path d="M157 207q2-26-10-47m9 32q8-12 13-31m-10 29q19-15 24-28" fill="none" stroke="#72916e" />
      <path d="M155 188q-11-3-17-14 12 2 17 8m10 3q9 1 18-10-11-1-17 4" fill="#a9be8d" stroke="#72916e" />
      <path d="m140 184 18 34 21-37-17 6-14-2Z" fill={lavender ? '#f4dcd1' : '#f2dbbb'} />
      <path d="m145 187 10 22 9-18m-7 18 16-24" fill="none" stroke="#ccab95" strokeWidth="1.45" />
      <path d="M157 207q-9-12-14-7-1 6 14 7 19-12 16-4-3 5-16 4l-4 7m4-7 7 6" fill="#df9aac" />
      <path d="M146 149q-2-11 5-9 4 1 4 6 7-7 11-2 3 6-6 10 9 6 3 10-5 3-10-5-4 9-10 5-4-4 3-10-11 0-10-6 1-6 10 1Z" fill={petals} />
      <path d="M168 153q-5-10 2-10 5 0 5 6 6-5 10 0 3 5-6 8 7 6 2 10-5 2-9-5-3 7-8 4-5-3 0-8-8-2-5-7 3-4 9 2Z" fill="#fff0b7" />
      <path d="M181 153q0-7 5-7 4 1 3 6 9-5 10 1 0 5-7 6 5 5 1 8-4 2-7-4-5 7-9 2-3-3 3-7-7 0-6-4 1-4 7-1Z" fill="#f9cbc1" />
      <circle cx="152" cy="153" r="4.4" fill="#ffdf9c" />
      <circle cx="172" cy="156" r="3.6" fill="#d9ad6f" />
      <circle cx="186" cy="157" r="3.2" fill="#ffdc9f" />
    </g>
  )
}

function Camera() {
  return (
    <g className="character-camera">
      <path d="m100 174 8-8h21l4 6h11q5 0 6 6v21q-1 6-7 6H98q-6 0-6-7v-16q0-8 8-8Z" fill="#c5d9c0" />
      <path d="M93 183h56v12H93Z" fill="#e4eacb" stroke="none" />
      <circle cx="122" cy="188" r="11" fill="#fdf0da" />
      <circle cx="122" cy="188" r="6.4" fill="#827d87" />
      <path d="m119 186 2-2" stroke="#f7e9f2" />
      <rect x="99" y="179" width="10" height="6" rx="2" fill="#f8dbac" />
      <path className="character-flash" d="m154 157 5-12 2 11 11 5-10 4-4 12-3-12-9-4Z" fill="#ffdf8e" />
    </g>
  )
}

export function CharacterArt({
  kind, action = 'idle', outfit = 'everyday', facing, look,
}: Pick<CharacterProps, 'kind' | 'action' | 'outfit' | 'facing' | 'look'>) {
  const lavender = kind === 'lavender'
  const mirrored = facing != null && facing !== (lavender ? 'left' : 'right')
  const ruby = useId()
  const face = `${ruby}-face`
  const hair = `${ruby}-hair`
  const dress = `${ruby}-dress`
  const blush = `${ruby}-blush`
  const upperHair = lavender ? '#655468' : '#a76f52'
  const lowerHair = lavender ? '#3d3244' : '#724536'
  const outfitColor = lavender ? '#bcaddd' : '#efacb8'
  const hemColor = lavender ? '#a08bc6' : '#d989a2'
  const shoeColor = lavender ? '#aa95c8' : '#ce8c9b'
  const cheekColor = lavender ? '#ee9eaf' : '#ec98a0'
  const party = outfit === 'party'
  const cozy = outfit === 'cozy' || action === 'sleep'
  const smiling = action === 'jump' || action === 'celebrate' || action === 'high-five' || action === 'dance'
  const resting = action === 'sleep' || action === 'sit' || (cozy && (action === 'drink' || action === 'eat'))
  const pupils = {
    '--look-x': `${Math.max(-2.3, Math.min(2.3, look?.x ?? 0)) * (mirrored ? -1 : 1)}px`,
    '--look-y': `${Math.max(-2.2, Math.min(2.2, look?.y ?? 0))}px`,
  } as CSSProperties

  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="character-art" viewBox="0 0 240 285" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={face} x1="0" y1="0" x2="0.1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#fff0dd" /><stop offset="1" stopColor="#f5c6a9" />
        </linearGradient>
        <linearGradient id={hair} x1="0.2" y1="0" x2="0.7" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor={upperHair} /><stop offset="1" stopColor={lowerHair} />
        </linearGradient>
        <linearGradient id={dress} x1="0" y1="0" x2="0.2" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor={outfitColor} /><stop offset="1" stopColor={hemColor} />
        </linearGradient>
        <radialGradient id={blush}>
          <stop stopColor={cheekColor} /><stop offset="1" stopColor={cheekColor} stopOpacity=".35" />
        </radialGradient>
      </defs>
      <ellipse className="character-shadow" cx="120" cy="260" rx="56" ry="9" fill="#695144" opacity=".13" />
      <g transform={mirrored ? 'translate(240 0) scale(-1 1)' : undefined}>
        <g className="character-motion" stroke="#65483f" strokeWidth="2.55" strokeLinecap="round" strokeLinejoin="round">
          <g className="character-hair-back">
            {lavender ? (
              <>
                <path d="M63 130q-10-14-8-38 2-37 31-54 26-14 54-4 37 2 48 38 11 38-2 62 6 11 5 20-16 14-40 8-30 11-67-1-21 4-35-10 12-8 14-21Z" fill={`url(#${hair})`} />
                <path d="M52 151q22-5 32-32m103 34q-13-6-14-19" fill="none" stroke="#917a96" strokeWidth="1.9" opacity=".64" />
              </>
            ) : (
              <>
                <path d="M63 83q-3 40-16 67-9 16-5 32 4 12-5 24 15 4 23-4 13 12 32 2l61-5q16 15 39 7-8-11-6-22 8 5 16-2-18-8-18-29 6-27-7-60-11-44-48-48-36-9-66 38Z" fill={`url(#${hair})`} />
                <path d="M59 143q0 11-9 28-5 11 2 19m22-30q-2 16-7 23-4 8 0 15m112-63q-2 19 4 29m-14 5q-5 16 5 27" fill="none" stroke="#c78d6c" strokeWidth="2" opacity=".6" />
              </>
            )}
          </g>

          <g className="character-leg character-leg-left">
            <path d={resting ? 'M100 213q-10 8-22 15-8 6-5 14 4 7 13 4l32-19Z' : 'M94 211q-2 17 0 36 5 6 16 4l8-40Z'} fill={`url(#${face})`} />
            <path d={resting ? 'm75 232 15 10-7 7q-7 5-13-3Z' : 'm94 233 17 1-2 17-16 1Z'} fill="#fffaf0" />
            <path d={resting ? 'M71 241q-9 8-13 5-9-1-11 7 2 9 21 8 14 0 19-10l-2-6q-9 4-14-4Z' : 'M93 246q6 1 13-3 4-1 6 4l3 10q-2 7-16 7-21 0-22-7-2-8 16-11Z'} fill={shoeColor} />
            <path d={resting ? 'M51 255q9 5 25 0' : 'M80 257q12 6 31 1'} fill="none" strokeWidth="1.55" />
          </g>
          <g className="character-leg character-leg-right">
            <path d={resting ? 'M125 219q14 1 28 12 6 7 0 12-6 5-15 1l-28-14Z' : 'M122 211l7 38q9 5 17 0 3-20-1-39Z'} fill={`url(#${face})`} />
            <path d={resting ? 'm144 225 11 8 0 10q-8 7-15 1l-4-5Z' : 'm128 234 18-2 1 19-17 0Z'} fill="#fffaf0" />
            <path d={resting ? 'M143 242q8 1 13-6 5-1 8 5 4 7 11 6 10 0 11 7-1 9-19 7-20 0-26-9Z' : 'M128 247q8 3 14-2 8-4 14 2 10 4 9 11-2 7-18 6-17 0-21-5Z'} fill={shoeColor} />
            <path d={resting ? 'M150 252q15 7 32 3' : 'M129 258q17 5 32 0'} fill="none" strokeWidth="1.55" />
          </g>

          <path d="M108 146v14q10 9 22 1l-1-17" fill={`url(#${face})`} />
          <path d="M102 154q15 13 37 0 13 3 19 13l-7 33-62 2-7-29q6-15 20-19Z" fill={cozy ? '#eee1ed' : '#fff0d8'} />
          <path d={resting ? 'M92 180q25 12 58 0 11 16 15 38-17 17-42 13-32 4-52-11Z' : 'M94 187q30 9 53-1l15 31q-14 10-40 9-29 3-48-10Z'} fill={`url(#${dress})`} />
          <path d={resting ? 'M77 214q24 12 45 9 24 1 39-11' : 'M80 213q25 10 43 6 18 2 33-5'} fill="none" stroke="#ffe7ed" strokeWidth="2" />
          {lavender ? (
            <>
              <path d="m97 157 7 2 2 18 27-1 3-16 7-2-2 29q-18 9-40 2Z" fill={outfitColor} />
              <path d="M108 178h24l-2 8q-11 4-21 0Z" fill="#dcd0f1" strokeWidth="1.65" />
              <path d="M103 173h.1m36-1h.1" stroke="#fff4c6" strokeWidth="3.25" />
              <path d="m121 180 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#fff4c6" stroke="none" />
            </>
          ) : (
            <>
              <path d="M104 156q4 11 15 19 9-4 16-19m-16 18 0 20m-27-8q24 11 53 1" fill="none" stroke="#ae8e70" strokeWidth="1.65" />
              <path d="M119 179h.1m1 8h.1" stroke="#ddad76" strokeWidth="3.25" />
              <path d="M98 158q15 27 44 43" fill="none" stroke="#b77968" strokeWidth="2" />
              <path d="M135 196q7-6 15-4 9 2 7 8-3 10-11 14-8-3-13-12-1-3 2-6Z" fill="#de8a9a" strokeWidth="1.8" />
              <path d="m141 196 3 2 6-3 0 5" fill="#aabc86" stroke="#6c8061" strokeWidth="1.2" />
              <path d="m141 202 1 1m7-1-1 2" stroke="#fff3d7" strokeWidth="1.25" />
            </>
          )}
          {party && <path d="M113 161q-13-8-14-1-1 7 14 4l12-2q13-8 13-1-1 6-13 4l-10 8 3-10" fill="#e9ba93" strokeWidth="1.8" />}
          {cozy && <path d="M97 181q5-7 10-7m31 0q5 2 8 6M106 201l2-5m9 7 2-5m12 4 3-4" fill="none" stroke="#fff0ee" strokeWidth="2" />}

          <g className="character-arm character-arm-left">
            <path d="M88 166q-11-3-16 11l-7 20 10 5 13-18" fill={cozy ? '#eee1ed' : '#fff0d8'} />
            <path d="m69 190 10 6m-12-1 10 5" fill="none" stroke="#c7a78e" strokeWidth="1.55" />
            <g className="character-hand character-hand-left">
              <path d="M67 196q-7 2-8 10 0 8 8 8 5-2 10-10l-1-4q-5 4-6 2l2-4q-3-3-5-2Z" fill={`url(#${face})`} />
              <path d="M64 207q2 1 3 0" fill="none" stroke="#c79079" strokeWidth="1.15" />
            </g>
          </g>
          <g className="character-arm character-arm-right">
            <path d="M151 166q12-2 17 12l8 18-10 6-14-18" fill={cozy ? '#eee1ed' : '#fff0d8'} />
            <path d="m170 190-9 5m11 0-9 5" fill="none" stroke="#c7a78e" strokeWidth="1.55" />
            <g className="character-hand character-hand-right">
              <path d="M174 195q8 3 7 12 0 7-8 7-6-2-9-9v-4q5 2 6 0l-3-3q2-4 7-3Z" fill={`url(#${face})`} />
              <path d="M177 207q-2 1-4 0" fill="none" stroke="#c79079" strokeWidth="1.15" />
            </g>
          </g>

          {lavender && cozy && (action === 'sleep' || action === 'sit') && (
            <g className="character-pillow">
              <path d="M94 181q14-4 40-1l11-5q5-1 3 5l-3 10q6 12 3 22l4 6q1 4-4 3l-12-2q-19 5-40 1l-10 4q-6 2-4-4l4-10q-3-11 1-23l-4-5q-3-6 3-4Z" fill="#dbc8e7" />
              <path d="M98 187q19-5 40 0m-41 27q16 5 38 0" fill="none" stroke="#f7e8f3" strokeWidth="2" />
              <path d="m116 191 2 7 7 2-7 3-2 7-3-7-7-2 7-3Z" fill="#f8df9e" stroke="#bda16e" strokeWidth="1.55" />
              <path d="M85 197q7-2 9 3 3 7-3 11-5 1-8-2m63-14q-7-1-8 5-1 5 4 8 4 1 8-3" fill={`url(#${face})`} strokeWidth="1.85" />
            </g>
          )}

          <g className="character-head">
            <g fill={`url(#${face})`}>
              <path d="M69 108q-10-11-18-1-5 9 4 19 5 7 17 6m99-25q10-5 15 2 5 9-4 18-6 5-14 5" />
              <path d="M62 97q0-45 52-53 58-5 63 43l-2 39q0 33-43 39-30 6-53-11-19-11-18-36Z" />
            </g>
            <path d="M53 112q5-3 9 5m122-3q-5-4-9 4" fill="none" stroke="#d29484" strokeWidth="1.45" />
            <circle cx="62" cy="128" r="2.8" fill={lavender ? '#ffe3a0' : '#f0b8c2'} strokeWidth="1.25" />
            <circle cx="177" cy="129" r="2.8" fill={lavender ? '#ffe3a0' : '#f0b8c2'} strokeWidth="1.25" />
            <g className="character-cheeks" stroke="none" opacity=".82">
              <ellipse cx="79" cy="132" rx="12.6" ry="7.25" fill={`url(#${blush})`} />
              <ellipse cx="160" cy="132" rx="13.7" ry="7.5" fill={`url(#${blush})`} />
            </g>
            <path className="character-blush-marks" d="m74 131-2 4m7-4-2 5m8-4-2 4m73-5-2 4m7-4-2 5m8-4-2 4" stroke="#d67d89" strokeWidth="1.25" />
            <path d="M82 101q7-5 13-2m49 0q7-5 14 0" fill="none" stroke="#805344" strokeWidth="2.2" />

            {action === 'sleep' && (
              <path className="character-closed-eyes" d="M82 117q8 9 16 0m44 0q9 9 18-1m-80 4 4-1m76-2 4 1" fill="none" strokeWidth="2.5" />
            )}
              <g className="character-eyes">
                <path d="M80 116q1-13 10-13 11 0 11 13-2 10-10 11-9 0-11-11Zm60 0q2-12 11-13 9 0 11 12-1 11-11 12-9 0-11-11Z" fill="#fffaf0" strokeWidth="1.15" />
                <g className="character-pupils" style={pupils} stroke="none">
                  <ellipse cx={lavender ? '89' : '93'} cy="115" rx="6.2" ry="9.7" fill={lavender ? '#584261' : '#6b453b'} />
                  <ellipse cx={lavender ? '149' : '153'} cy="115" rx="6.2" ry="9.7" fill={lavender ? '#584261' : '#6b453b'} />
                  <ellipse cx={lavender ? '90' : '94'} cy="118" rx="3.65" ry="5" fill={lavender ? '#836689' : '#a67452'} />
                  <ellipse cx={lavender ? '150' : '154'} cy="118" rx="3.65" ry="5" fill={lavender ? '#836689' : '#a67452'} />
                  <circle cx={lavender ? '87' : '91'} cy="111" r="2.35" fill="#fff8e6" />
                  <circle cx={lavender ? '147' : '151'} cy="111" r="2.35" fill="#fff8e6" />
                  <circle cx={lavender ? '91' : '95'} cy="120" r="1.25" fill="#fff8e6" />
                  <circle cx={lavender ? '152' : '156'} cy="120" r="1.25" fill="#fff8e6" />
                </g>
                <path d="M78 109l4 3q4-9 10-9 5 0 8 5m42 2q4-7 10-7t9 7l3-3" fill="none" stroke="#523c3a" strokeWidth="2.05" />
              </g>

            <path d="M117 126q2-3 5 0" fill="none" stroke="#c18775" strokeWidth="1.45" />
            {smiling ? (
              <>
                <path d="M107 136q14 4 26-1-2 17-13 16-9 0-13-15Z" fill="#975451" strokeWidth="1.8" />
                <path d="M114 147q5-7 13-2-3 6-8 5Z" fill="#f09da2" stroke="none" />
                <path d="M110 137q9 4 20 0" fill="none" stroke="#fff1de" strokeWidth="2.7" />
              </>
            ) : action === 'sleep' || action === 'drink' ? (
              <ellipse cx="120" cy="139" rx="4" ry="5" fill="#af695e" strokeWidth="1.7" />
            ) : (
              <path d="M109 136q10 10 22-1" fill="none" stroke="#9a594d" strokeWidth="2.1" />
            )}

            <g className="character-fringe">
              {lavender ? (
                <>
                  <path d="M59 107q-9-13-3-32 6-23 26-36 19-11 41-8 17 1 24 7 22 2 33 23 12 26 1 47l-9 8q1-19-9-26-9-4-16-16-1 14 5 19-15-1-26-18-2 9 6 19-15 0-26-15-1 10 6 17-17 1-26-11-5 12-17 16l-2 13Z" fill={`url(#${hair})`} />
                  <path d="M64 80q13-33 45-38 22-3 38 8m-58 0q12-7 22-7m16 8q20 3 37 20m-62-15q14-2 24 7m-53 11q-4 5-5 12" fill="none" stroke="#9b839f" strokeWidth="2.1" opacity=".67" />
                  <path d="M81 65q16-14 34-15m20-7q7 1 12 5" fill="none" stroke="#c7abc4" strokeWidth="1.5" opacity=".48" />
                  <g transform="translate(158 53) rotate(19)" fill="#c7b8ec" stroke="#675574" strokeWidth="2.05">
                    <path d="M0 0q-15-18-23-12-3 9 3 20Q-13 13 0 3m2-4q14-18 22-9 3 12-4 19-8 0-19-5" />
                    <path d="M-12 4q3-4 10-4M12 3Q7-2 2 0" fill="none" stroke="#967fb9" strokeWidth="1.4" />
                    <rect x="-4" y="-5" width="10" height="11" rx="4" fill="#eadcf7" />
                  </g>
                </>
              ) : (
                <>
                  <path d="M59 109q-10-16-5-33 4-26 30-39 21-13 46-7 14 2 20 9 21 3 32 21 15 25-4 49l-8-18q-26-1-44-26-13 25-39 31-7 4-15 4l-6 14Z" fill={`url(#${hair})`} />
                  <path d="M61 78q12-29 40-35 15-4 27 1m-46 7q9-5 19-6m24 8q-14 24-39 31m45-31q10 18 26 23m-95 9q-3 7-1 13m84-48q17 3 25 20" fill="none" stroke="#d79e76" strokeWidth="2.15" opacity=".62" />
                  <path d="M75 62q10-11 22-13m37-12q8 2 13 8" fill="none" stroke="#efbe96" strokeWidth="1.65" opacity=".62" />
                  <g transform="translate(73 78) rotate(22)" strokeWidth="1.75">
                    <path d="M-8 5-18 2q-2-1-2 3-1 4 3 4l12 2" fill="#f1ce86" stroke="#88654d" />
                    <path d="M-8-3q4-4 8 0 6-5 10 0 4 7-9 17Q-10 11-12 5q-2-5 4-8Z" fill="#e58b97" stroke="#895855" />
                    <path d="m-2 0-4-5 5 1 2-6 2 5 6 0-5 5Z" fill="#a9bc83" stroke="#74845e" />
                    <path d="m-5 5 1 1m5 2-1 2m5-7-1 1" fill="none" stroke="#fff3cc" strokeWidth="1.35" />
                  </g>
                </>
              )}
            </g>
          </g>
          {action === 'flowers' && <Bouquet lavender={lavender} />}
          {action === 'photo' && <Camera />}
          {action === 'drink' && tea}
          {action === 'eat' && slice}
          {action === 'sleep' && (
            <g className="character-dream" fill="none" stroke={lavender ? '#8b75ac' : '#a27681'} strokeWidth="2.7">
              <path d="M188 70h10l-10 9h10m4-24h12l-11 10h11m3-25h13l-12 11h12" />
            </g>
          )}
        </g>
      </g>
    </svg>
  )
}
