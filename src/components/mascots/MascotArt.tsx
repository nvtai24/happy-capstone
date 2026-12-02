import { useId } from 'react'

export type MascotKind = 'mochi' | 'bubu' | 'pipi' | 'momo'

export function MascotArt({
  kind, action = 'idle',
}: {
  kind: MascotKind; action?: string
}) {
  const id = useId()
  const coat = `${id}-coat`
  const coatColors = {
    mochi: ['#fff7e7', '#f1d9ac'],
    bubu: ['#fffbf0', '#efe4e4'],
    pipi: ['#fff6b2', '#f3cb77'],
    momo: ['#ce9f77', '#a97857'],
  }
  const [light, shade] = coatColors[kind]
  const body = `url(#${coat})`
  const awake = kind === 'mochi' && action !== 'idle' && action !== 'sleep'

  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="mascot-art" viewBox="0 0 160 145" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={coat} x1=".12" y1="0" x2=".65" y2="1">
          <stop stopColor={light} /><stop offset="1" stopColor={shade} />
        </linearGradient>
      </defs>
      <ellipse className="mascot-shadow" cx="81" cy="130" rx={kind === 'mochi' ? 55 : 38} ry="6" fill="#795f45" opacity=".17" />
      <g className="mascot-body" stroke="#765747" strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round">
        {kind === 'mochi' && (
          <>
            <path className="mascot-tail" d="M107 113q28 9 31-9 2-9-6-12-3-1-3-5 3-7 11-1 14 9 8 23-7 18-34 16" fill={body} />
            <path d="M61 87q35-17 56 3 16 14 5 29-9 11-39 7-16 3-27-3-16-12 5-36Z" fill={body} />
            <path d="M103 86q13 7 16 15m-23-13q11 6 14 13" fill="none" stroke="#cda77f" opacity=".75" strokeWidth="1.9" />
            <path d="M94 110q15-12 22 1 3 8-12 11" fill="none" stroke="#be9975" strokeWidth="1.7" />
            <path d="M63 113q12-2 12 7-2 7-15 7-13 0-15-7 0-9 18-7Z" fill="#fbebd0" />
            <path d="M57 122v3m6-4 1 4" fill="none" stroke="#c19e80" strokeWidth="1.45" />
            <path d="M30 82q-1-13 4-26 11 2 21 15 10-2 20 0 9-13 22-14 4 15 0 26 12 11 8 20 3 3-1 7l-4 1q-2 6-12 11l-7 1q-14 9-33 4-16-4-22-14-5-3-4-7-5-2-3-7 2-9 11-17Z" fill={body} />
            <path d="M34 76q0-9 3-14 7 3 13 10m33 0q5-8 11-10 1 8-1 15" fill="#efb8b2" stroke="#c59283" strokeWidth="1.55" />
            <path d="M53 75q6 8 3 13m6-13q4 8 1 13m8-12q3 5 2 10" fill="none" stroke="#d3aa7b" strokeWidth="1.85" />
            <ellipse cx="39" cy="106" rx="8.1" ry="4.9" fill="#eda6a8" fillOpacity=".68" stroke="none" />
            <ellipse cx="88" cy="106" rx="8.1" ry="4.9" fill="#eda6a8" fillOpacity=".68" stroke="none" />
            {awake
              ? <path d="M44 100q0-4 3-4t3 4v3q0 4-3 4t-3-4Zm33 0q0-4 3-4t3 4v3q0 4-3 4t-3-4Z" fill="#775044" stroke="none" />
              : <path d="M39 98q6 7 13 2m24 0q7 4 13-3" fill="none" strokeWidth="1.9" />}
            <path d="M59 105q5-3 10 0-1 4-5 5-4-2-5-5Z" fill="#e6a09d" strokeWidth="1.4" />
            <path d="M64 109q-3 7-8 4m8-4q2 6 7 3m-44-12-7-2m8 8-8 2m79-9 9-3m-9 9 8 1" fill="none" strokeWidth="1.55" />
            {!awake && (
              <g className="mascot-dream" fill="none" stroke="#a17d8c" strokeWidth="2.1">
                <path d="M109 69h9l-9 8h9m2-21h11l-10 9h10m3-24h13l-11 11h11" />
              </g>
            )}
          </>
        )}
        {kind === 'bubu' && (
          <>
            <g className="mascot-ears">
              <path d="M53 64Q35 46 41 24q2-7 8-9 14-4 22 25l3 24m9 0q2-42 15-50 9-6 14 3 10 17-9 48" fill={body} />
              <path d="M57 58q-13-22-9-33 2-7 7-3 8 5 13 31m22 0q9-31 15-32 7 1 2 17-3 10-8 17" fill="#f3c1ca" stroke="#c895a1" strokeWidth="1.5" />
            </g>
            <path d="M60 94q-16 17-11 28 2 5 16 6l32-1q12 0 16-6 7-11-10-27" fill={body} />
            <path d="M53 118q-11 1-12 8 1 7 14 7 13 0 17-7m22 0q7 10 21 5 6-2 3-8-3-5-13-5" fill={body} />
            <path d="M61 102q12 11 38 10" fill="none" stroke="#9a7163" />
            <path d="M82 100q4-1 8 0l12 6-5 18q-9 5-22-2l-3-15Z" fill="#a9c5ac" />
            <path d="m73 108 14 8 14-8" fill="none" stroke="#789680" strokeWidth="1.5" />
            <path d="M88 110v.1" stroke="#fff1b4" strokeWidth="3.1" />
            <path d="M49 67q13-14 35-13 29 4 34 23 7 15-9 25-13 9-31 9-19 1-35-9-14-10-7-24 3-6 13-11Z" fill={body} />
            <path d="M45 77q5-11 19-15" fill="none" stroke="#fffefa" strokeWidth="2.3" />
            <path d="M55 82q0-5 3-5 4 0 4 5v4q0 4-4 4-3 0-3-4Zm41 0q0-5 3-5 4 0 4 5v4q0 4-4 4-3 0-3-4Z" fill="#6d5147" stroke="none" />
            <ellipse cx="49" cy="91" rx="8" ry="4.5" fill="#f1b0b9" stroke="none" />
            <ellipse cx="108" cy="91" rx="8" ry="4.5" fill="#f1b0b9" stroke="none" />
            <path d="M75 88q4-2 8 0-1 4-4 4-3 0-4-4Z" fill="#e0a2a6" strokeWidth="1.25" />
            <path d="M79 92q-4 5-8 1m8-1q3 5 7 1" fill="none" strokeWidth="1.6" />
            <g className="mascot-prop">
              {action === 'flowers' ? (
                <>
                  <path d="m48 119-8-30m9 28 9-36m-9 38-22-24" fill="none" stroke="#779370" />
                  <path d="M27 95q-5-9 1-9 4-1 5 5 8-3 8 3 0 4-6 3-1 8-5 6-3-1-1-6-9 3-9-3 0-5 7 1Z" fill="#ecd092" />
                  <path d="M40 88q-5-8 0-10 4-2 6 4 6-3 7 2 1 4-5 5 1 7-5 7-4 0-3-7-8 2-8-2 0-5 8 1Z" fill="#ec9cab" />
                  <path d="M57 81q-2-9 3-9 4 0 4 5 7-4 8 1 0 5-5 5 3 7-2 8-5 1-6-5-7 4-8-1-1-5 6-4Z" fill="#c8bbde" />
                  <path d="m27 100 23 28 12-31-13 7Z" fill="#f5d6b1" />
                  <path d="m43 115 12-2" stroke="#c88696" />
                </>
              ) : (
                <>
                  <path d="M36 99q14-6 28 1l1 23-29 2Z" fill="#f8e1b5" />
                  <path d="m37 100 14 11 12-10" fill="none" stroke="#b08d76" strokeWidth="1.55" />
                  <path d="M48 111q-1-5 3-3 4-4 5 0 1 3-4 7Z" fill="#eb9ca9" stroke="none" />
                </>
              )}
              <path d="M39 113q-8-7-12 0-2 5 6 8 5 1 8-3" fill={body} strokeWidth="1.85" />
            </g>
          </>
        )}
        {kind === 'pipi' && (
          <>
            <path d="M74 37q5-13 11-5l12 20 25 3q8 1 6 8-1 5-23 22l5 24q1 9-8 7L80 105l-24 13q-7 4-9-3l5-28L31 69q-7-7 2-11l28-5Z" fill={body} stroke="#8d6a44" />
            <path d="M40 63l24-5m1-1 13-22m7 3 10 18" fill="none" stroke="#fff8cb" strokeWidth="3" />
            <path d="M78 100q-11 3-27 13m37-12q9 6 17 8" fill="none" stroke="#e3ae63" strokeWidth="1.7" />
            <ellipse cx="60" cy="79" rx="7.5" ry="4.4" fill="#e9a1a0" stroke="none" />
            <ellipse cx="101" cy="79" rx="7.7" ry="4.4" fill="#e9a1a0" stroke="none" />
            <path d="M65 69q1-5 4-4 3 0 3 5t-3 5q-4 0-4-6Zm22 0q0-4 3-4 4 0 4 5 0 4-4 5-3 0-3-6Z" fill="#7d5741" stroke="none" />
            <path d="M74 78q5 2 12-1-1 8-6 9-4 0-6-8Z" fill="#b3765f" strokeWidth="1.65" />
            <path className="mascot-sparkle" d="m27 39 3-7 3 7 7 3-7 3-3 7-3-7-7-3Zm102 48 4-9 3 9 9 3-9 4-3 8-4-8-8-4Z" fill="#ffe8a4" stroke="#b7965f" strokeWidth="1.5" />
            <circle cx="115" cy="35" r="2.5" fill="#e5b57a" stroke="none" /><circle cx="41" cy="103" r="2.4" fill="#e0ac76" stroke="none" />
          </>
        )}
        {kind === 'momo' && (
          <>
            <path d="M52 87q-10 14-9 29l7 11q13 8 37 3 13 1 23-4 8-3 9-10-1-21-15-33" fill={body} />
            <path d="M56 118q-14-7-17 4-2 9 13 12 13 1 16-7m24 0q2 9 16 6 13-2 13-9-3-9-18-5" fill={body} />
            <ellipse cx="49" cy="126" rx="7.7" ry="4.2" fill="#e4b398" stroke="none" />
            <ellipse cx="110" cy="126" rx="7.7" ry="4.2" fill="#e4b398" stroke="none" />
            <path d="M58 52q-17 6-24-5-8-13 2-23 13-11 28 5m32 0q16-13 27-2 9 8 3 21-5 9-23 4" fill={body} />
            <path d="M55 39q-7-14-15-8-6 6-2 12 4 6 13 4m51-5q10-14 17-9 7 7 1 13-4 6-12 3" fill="#e0aa97" strokeWidth="1.55" />
            <path d="M38 54q8-22 32-25 6-7 12-5l-1 4q33 1 44 26 10 25-8 40-12 13-38 11-29 2-43-18-9-14 2-33Z" fill={body} />
            <path d="M42 55q11-17 24-19m42 8q9 5 13 13" fill="none" stroke="#efc099" strokeWidth="2" />
            <path d="M58 76q12-7 23-4 15-2 23 9 9 14-8 18-15 5-31 0-15-5-7-23Z" fill="#f3d5b1" stroke="#aa825f" strokeWidth="1.4" />
            <ellipse cx="52" cy="77" rx="8.3" ry="4.65" fill="#d9988d" stroke="none" />
            <ellipse cx="109" cy="78" rx="8.3" ry="4.65" fill="#d9988d" stroke="none" />
            <path d="M58 64q0-4 3-4t3 4v4q0 4-3 4t-3-4Zm38 0q0-4 3-4t3 4v4q0 4-3 4t-3-4Z" fill="#5a453e" stroke="none" />
            <path d="M74 77q5-3 14 0 1 3-3 6-6 5-10 0-3-3-1-6Z" fill="#785145" strokeWidth="1.6" />
            <path d="M81 85q-1 6-7 5m7-5q2 6 8 4" fill="none" strokeWidth="1.65" />
            <path d="M75 104q-8-11-16-7-6 7 1 13 8 1 15-4m10-3q8-9 15-5 4 6 0 10-6 4-15-3" fill="#bea9db" strokeWidth="1.85" />
            <rect x="75" y="101" width="10" height="8" rx="3" fill="#e0cfed" strokeWidth="1.6" />
            <g className="mascot-prop">
              <path d="m67 107 5-5h16l4 5h8q4 0 4 5v11q0 5-5 5H63q-5 0-5-5v-11q0-5 5-5Z" fill="#a7c2aa" />
              <path d="M59 113h45v7H59Z" fill="#dce7c5" stroke="none" />
              <circle cx="81" cy="116" r="8.5" fill="#f5dfb4" strokeWidth="1.8" />
              <circle cx="81" cy="116" r="5" fill="#7d7989" strokeWidth="1.35" />
              <path d="m79 115 2-2" stroke="#faf1e5" strokeWidth="1.45" />
              <path d="M65 112h4" stroke="#f8df9e" strokeWidth="2.7" />
              <path d="M54 108q11 0 11 7-1 6-8 5-5-2-5-7m55-5q-9 0-10 7 2 6 8 5 5-1 6-7" fill={body} strokeWidth="1.7" />
              <path className="mascot-flash" d="m103 98 5-11 4 11 11 3-11 4-4 11-4-11-12-4Z" fill="#fff0aa" stroke="#b6935f" strokeWidth="1.75" />
            </g>
          </>
        )}
      </g>
    </svg>
  )
}
