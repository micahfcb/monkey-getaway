import { Pic } from '../ui/pic.tsx'
import type { Tile } from './rally.ts'

export function Thread() {
  return <svg width="0" height="0" style={{position:'absolute'}} aria-hidden>
    <defs>
      <pattern id="pgWeave" width="3" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 3L3 0" stroke="#fff" opacity=".15"/><path d="M0 0L3 3" stroke="#341b46" opacity=".1"/>
      </pattern>
      {Object.entries({
        honey:['#fff894','#ffc12c','#dc6c0a'], berry:['#ff9077','#f14440','#912244'],
        cream:['#fffdeb','#ffe1ab','#f7a862'], fluff:['#dc9552','#a65427','#502339'],
        black:['#826286','#483656','#201d39'], aqua:['#90ffe6','#16bfcd','#17639d'],
        pink:['#ffdfbf','#ff727c','#cf3964'], mint:['#e9ff86','#9cda55','#198568'],
      }).map(([name, colors]) => <radialGradient id={'pg'+name} key={name} cx=".42" cy=".18" r=".83">
        {colors.map((color,i)=><stop key={i} offset={i/2} stopColor={color}/>)}
      </radialGradient>)}
      <g id="pgFace" fill="#412336">
        <ellipse cx="42" cy="52" rx="3" ry="4"/><ellipse cx="58" cy="52" rx="3" ry="4"/>
        <path d="M46 57Q50 62 54 57" fill="none" stroke="#412336" strokeWidth="2.3" strokeLinecap="round"/>
      </g>
      <path id="pgStar" d="M44 14Q50 1 57 14L66 31 85 34Q99 36 89 47L76 61 79 81Q81 94 68 88L50 79 32 88Q19 94 21 81L24 61 11 47Q1 36 15 34L34 31Z"/>
    </defs>
  </svg>
}

export function Toy({ tile }: { tile: Tile }) {
  if (tile === 'banana') return <Pic name="banana" />
  if (tile === 'empty') return null
  return <svg className="pg-toy" viewBox="0 0 100 100" aria-hidden>
    {tile === 'star' ? <>
      <use href="#pgStar" fill="url(#pghoney)" stroke="#a75616" strokeWidth="3"/>
      <use href="#pgStar" fill="url(#pgWeave)" stroke="#fff9b1" strokeWidth="2" strokeDasharray="4 3" transform="translate(6 6)scale(.88)"/>
      <use href="#pgFace"/>
    </> : tile === 'cap' ? <>
      <rect x="24" y="48" width="52" height="44" rx="18" fill="url(#pgcream)" stroke="#a25339" strokeWidth="3"/>
      <use href="#pgFace" y="19"/>
      <path d="M50 9C19 9 -2 43 9 56Q14 62 50 62T91 56C102 43 81 9 50 9Z" fill="url(#pgberry)" stroke="#a92b3f" strokeWidth="3"/>
      <path d="M11 53Q50 62 89 53" fill="none" stroke="#fff1ba" strokeDasharray="4 3" strokeWidth="2"/>
      <path d="M34 43L50 26 66 43" fill="none" stroke="#fffbe0" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
    </> : <>
      {[0,1].map(i=><g key={i} transform={i?'translate(100 0)scale(-1 1)':''}>
        <ellipse cx="27" cy="27" rx="24" ry="15" transform="rotate(35 27 27)" fill="#fff" stroke="#85ceed" strokeWidth="4"/>
        <ellipse cx="25" cy="48" rx="21" ry="10" fill="#daf7ff" stroke="#85ceed" strokeWidth="4"/>
      </g>)}
      <ellipse cx="50" cy="48" rx="33" ry="29" fill="url(#pgblack)"/>
      <ellipse cx="50" cy="44" rx="23" ry="22" fill="url(#pghoney)"/>
      <use href="#pgFace" y="-11"/>
      <path d="M34 74L50 89 66 74" stroke="#842149" strokeWidth="17" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M34 74L50 89 66 74" stroke="#fffbe0" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </>}
  </svg>
}

export function Kart({ player }: { player: number }) {
  const coat = player ? 'url(#pgaqua)' : 'url(#pgberry)'
  return <svg viewBox="0 0 120 114" aria-hidden>
    <ellipse cx="60" cy="105" rx="56" ry="8" fill="#35203b66"/>
    {[0,1].map(i=><g key={i} transform={i?'translate(120 0)scale(-1 1)':''}>
      <rect x="6" y="70" width="28" height="39" rx="11" fill="url(#pgblack)"/>
      <path d="M11 79H28M11 87H28M11 95H28" stroke="#fff2cc" opacity=".2" strokeWidth="3"/>
      <circle cx="26" cy="38" r="16" fill="url(#pgfluff)"/>
      <circle cx="26" cy="38" r="10" fill="url(#pgpink)"/>
      <ellipse cx="28" cy="66" rx="10" ry="13" fill="url(#pgcream)"/>
    </g>)}
    <ellipse cx="60" cy="40" rx="34" ry="33" fill="url(#pgfluff)"/>
    <ellipse cx="60" cy="40" rx="34" ry="33" fill="url(#pgWeave)"/>
    <path d="M59 10Q65 24 60 60" stroke="#ffdda2" opacity=".6" strokeDasharray="2 2" fill="none"/>
    <path d="M29 30Q57 21 91 30Q87 4 64 3Q37 0 29 30" fill={coat}/>
    <path d="M29 29Q61 19 91 29" stroke="#ffe592" strokeWidth="5" fill="none"/>
    <circle cx="60" cy="6" r="5" fill="url(#pghoney)"/>
    <rect x="17" y="65" width="86" height="37" rx="15" fill={coat} stroke="#733745" strokeWidth="2"/>
    <rect x="22" y="70" width="76" height="27" rx="11" fill="url(#pgWeave)" stroke="#ffe6b6" strokeDasharray="3 2"/>
    <circle cx="34" cy="82" r="7" fill="url(#pghoney)"/>
    <circle cx="86" cy="82" r="7" fill="url(#pghoney)"/>
    <circle cx="60" cy="84" r="17" fill="url(#pgcream)"/>
    <text x="60" y="92" fontSize="23" textAnchor="middle" fill="#573043">{player+1}</text>
  </svg>
}

export function Island({ world }: { world: number }) {
  const sky = ['#47c9fc','#ff9270','#6354bb'][world]
  const grass = ['url(#pgmint)','url(#pghoney)','url(#pgaqua)'][world]
  return <svg viewBox="0 0 600 320" preserveAspectRatio="none" className="pg-island" aria-hidden>
    <rect width="600" height="320" fill={sky}/>
    <circle cx="430" cy="111" r="62" fill="#fff4af" stroke="#fffadb44" strokeWidth="19"/>
    {[10,300,530].map((x,i)=><g key={x} transform={`translate(${x} ${75+i*29})`} fill="url(#pgcream)">
      <ellipse rx="75" ry="23"/><circle cx="-15" cy="-14" r="33"/><circle cx="22" cy="-8" r="26"/>
    </g>)}
    {[80,220,396,519].map((x,i)=><ellipse key={x} cx={x} cy="303" rx="142" ry={132-i%2*62} fill={grass}/>)}
    <g transform="translate(146 98)">
      <path d="M-15 10L-29 150H29L15 10Z" fill="url(#pgcream)" stroke="#e57a58" strokeWidth="2"/>
      <path d="M-21 60H21L24 87H-24ZM-16 17H16L18 33H-18Z" fill="url(#pgberry)"/>
      <rect x="-18" y="-19" width="36" height="34" rx="5" fill="url(#pghoney)" stroke="#914034" strokeWidth="4"/>
      <path d="M-26 -20Q0 -61 26 -20Z" fill="url(#pgberry)"/>
    </g>
    {[15,132,451,599].map((x,i)=><ellipse key={x} cx={x} cy="347" rx="166" ry={i%3?116:166} fill={grass}/>)}
    <rect width="600" height="320" fill="url(#pgWeave)"/>
  </svg>
}
