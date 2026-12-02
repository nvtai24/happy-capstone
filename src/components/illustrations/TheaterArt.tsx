import { useId } from 'react'

export function Flower({ x = 0, y = 0, scale = 1, color = '#f7a7b4', leaf = '#7d9a65' }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#79564b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M0 7Q5 28 0 55M2 41Q-11 25-19 33Q-14 45 2 43M2 48Q14 30 23 33Q18 45 2 49" fill={leaf}/>
    <path d="M0-6C-10-19-21-6-12 1C-27 7-15 20-5 12C-2 29 14 23 11 12C23 16 26 1 13-1C19-13 6-20 0-6Z" fill={color}/>
    <circle r="5" cy="4" fill="#ffe4a4"/>
  </g>
}

export function Spark({ x, y, size = 12, color = '#ffe19c' }: { x: number; y: number; size?: number; color?: string }) {
  return <path transform={`translate(${x} ${y}) scale(${size / 12})`} d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12Z" fill={color} stroke="#9d7653" strokeWidth="1.2" strokeLinejoin="round"/>
}

export function TheaterArt({ garden = false }: { garden?: boolean }) {
  const id = useId()
  return <svg className="theater-art" viewBox="0 0 660 490" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id={id} width="19" height="19" patternUnits="userSpaceOnUse">
        <circle cx="1.2" cy="1.2" r="0.75" fill="#a68c65" opacity=".24"/>
      </pattern>
    </defs>
    <path d="M-12-10H672V506H-12Z" fill={garden ? '#f9edcf' : '#fff2db'}/>
    <path d="M0 0h660v490H0Z" fill={`url(#${id})`}/>
    <path d="M67 369V189C67 87 173 29 330 29S593 87 593 189V369" fill={garden ? '#fdf6e4' : '#fffae9'} stroke="#cdb48e" strokeWidth="2" strokeDasharray="5 6"/>
    <circle cx={garden ? 504 : 329} cy="170" r="67" fill="#ffe4a5" opacity=".45"/>
    <path className="theater-cloud" d="M71 215c17-12 40-13 60-6 13-26 52-23 61 1 16-4 46 6 45 15H71ZM422 235c12-10 35-9 45-8 10-20 42-24 56-2 13-3 36 1 46 11Z" fill="#fffdf3" opacity=".9"/>
    <path d="M0 385Q120 337 283 389Q491 325 660 371V490H0Z" fill="#d4dfaf" stroke="#8fa474" strokeWidth="2"/>
    <path d="M0 420Q199 372 345 419Q521 373 660 407V490H0Z" fill="#e5dfae" stroke="#a9ac75" strokeWidth="1.7"/>
    <path d="M0 454Q112 429 165 448M514 453q86-21 146-14M249 465q68-15 163-5" fill="none" stroke="#b0a97b" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 7"/>
    {[[-17,375,1.8],[33,396,1.45],[77,437,1.02],[106,420,.62],[594,426,.88],[630,395,1.55],[672,369,1.8],[151,442,.63],[555,444,.65],[203,471,.58]].map(([x,y,s], i) => <Flower key={i} x={x} y={y} scale={s} color={['#ed9eaf','#ffebad','#e5b7e6','#fff7e6'][i % 4]}/>)}
    <g fill="none" stroke="#839462" strokeWidth="2" strokeLinecap="round"><path d="m40 452 4 11 4-9m80-1 4 11 5-7m369-14 5 11 4-9m73 16 3 10 5-7m-360-38 4 8 5-8m115 10 5 7 5-9"/></g>
    {[[206,113,12],[456,98,15],[117,171,9],[547,174,10],[475,306,10],[150,294,8],[330,58,13],[298,311,9],[379,292,8]].map(([x,y,s])=><Spark key={x} x={x} y={y} size={s}/>)}
    <g fill="#dba7ad"><circle cx="251" cy="86" r="2.4"/><circle cx="415" cy="141" r="3"/><circle cx="171" cy="194" r="2.5"/><circle cx="487" cy="126" r="2.2"/><circle cx="481" cy="263" r="2.7"/><circle cx="181" cy="276" r="2.9"/></g>
    {garden && <g stroke="#a3775b" strokeWidth="1.6" fill="none"><path d="M59 18q181 130 543 4"/>{[[111,49,'#ed9eaf'],[177,70,'#c7b0e6'],[243,79,'#f3ca70'],[311,80,'#a8c599'],[381,75,'#ed9eaf'],[452,64,'#c7b0e6'],[525,45,'#f3ca70']].map(([x,y,c])=><path key={x} d={`M${x} ${y}l37 2-17 28Z`} fill={String(c)}/>)}</g>}
  </svg>
}

function Drape({ mirrored = false }: { mirrored?: boolean }) {
  return <path className={mirrored ? 'curtain-panel curtain-panel-right' : 'curtain-panel'} d="M-8-8h219c-13 42-42 75-77 88-30 12-42 42-49 78-10 47-25 104-65 153L-8 343Z" fill={mirrored ? '#c9b5df' : '#f3aebd'} stroke="#9f6c75" strokeWidth="2.2"/>
}

export function Curtains() {
  return <svg className="curtains" viewBox="0 0 660 490" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <Drape/><g fill="none" stroke="#ce8997" strokeWidth="2.2" strokeLinecap="round"><path d="M36-7Q49 61 18 144M81-6Q88 69 39 114M127-4Q121 52 71 86M173-5Q163 38 128 58M15 280Q52 216 65 162"/></g>
    <g transform="translate(660 0) scale(-1 1)"><Drape mirrored/><g fill="none" stroke="#a18bbd" strokeWidth="2.2" strokeLinecap="round"><path d="M36-7Q49 61 18 144M81-6Q88 69 39 114M127-4Q121 52 71 86M173-5Q163 38 128 58M15 280Q52 216 65 162"/></g></g>
    <path d="M-5-8H665V20Q624 50 583 16Q536 53 480 16Q427 61 365 16Q335 40 300 16Q233 59 177 16Q123 51 75 16Q36 51-5 20Z" fill="#efc2be" stroke="#a36c76" strokeWidth="2"/>
    <g stroke="#956f50" strokeWidth="1.6" fill="#f8d98c" strokeLinejoin="round"><path d="M9 137q34 18 76-14l3 9Q45 167 8 146Z"/><path d="M651 137q-34 18-76-14l-3 9q43 35 80 14Z"/><path d="M53 146l-11 25 12-2 7-25m547 2 11 25-12-2-7-25"/></g>
  </svg>
}

export function StampArt() {
  return <svg viewBox="0 0 100 104" aria-hidden="true">
    <path d="M7 8H93V96H7Z" fill="#fffaf0" stroke="#c59082" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round"/>
    <rect x="14" y="14" width="72" height="76" rx="2" fill="#f7df9d" stroke="#cca56e"/>
    <path d="M49 26q3 0 5 5l6 11 13 2q6 1 2 6l-10 9 2 14q1 6-4 3l-14-7-12 7q-6 2-5-3l3-14-10-9q-4-5 2-6l13-2 6-12q2-4 3-4Z" fill="#ffecae" stroke="#956847" strokeWidth="2.4"/>
    <g fill="#79564b"><ellipse cx="43" cy="54" rx="1.8" ry="2.7"/><ellipse cx="56" cy="54" rx="1.8" ry="2.7"/></g>
    <path d="M46 59q4 5 7 0" fill="none" stroke="#79564b" strokeWidth="1.6" strokeLinecap="round"/>
    <ellipse cx="38" cy="59" rx="4" ry="2" fill="#eb9d9b"/><ellipse cx="61" cy="59" rx="4" ry="2" fill="#eb9d9b"/>
    <Spark x={73} y={31} size={5} color="#fff7df"/><Spark x={26} y={69} size={5} color="#fff7df"/>
  </svg>
}
