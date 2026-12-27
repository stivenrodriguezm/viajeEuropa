const paths={
 hoy:'M4 10 12 3l8 7v10H4ZM9 20v-7h6v7',
 plan:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1',
 mapa:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15m6-12v15',
 idioma:'M2 5h12M8 2v3M4 8c1 4 4 7 8 8M12 5C11 12 6 15 2 17m10 4 5-12 5 12m-8-4h6',
 familia:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM16 3.3a4 4 0 0 1 0 7.5M17 14a5 5 0 0 1 5 5v2',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 7v10m-5-5h10',
 back:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',close:'m6 6 12 12M6 18 18 6',
 check:'m5 12 4 4L19 6',ok:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-15 0 3 3 7-7',
 hotel:'M3 4v16m18 0v-9a3 3 0 0 0-3-3h-6v8M3 16h18M9 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 route:'m3 10 18-7-7 18-2-9Z',ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4Zm13 0v2m0 4v2m0 4v2',
 list:'M9 5H5v16h14V5h-4M9 3h6v4H9ZM8 12l1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 call:'M7 3H4a2 2 0 0 0-2 2c0 9 8 17 17 17a2 2 0 0 0 2-2v-4l-5-2-2 2a15 15 0 0 1-6-6l2-2Z',
 chat:'M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5ZM8 12h.1m4 0h.1m4 0h.1',
 voice:'M3 9h4l5-4v14l-5-4H3Zm13-1q4 4 0 8m3-11q7 7 0 14',out:'M6 18 18 6M7 6h11v11',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 plane:'m2 14 8-5V4a2 2 0 0 1 4 0v5l8 5v2l-8-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 2Z',
 train:'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM5 11h14M12 3v8M8 15h.1m8 0h.1M5 21l3-3m8 0 3 3',
 edit:'m4 16 13-13 4 4L8 20l-5 1Zm10-10 4 4',
 gps:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-8 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 folder:'M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v10H2ZM2 10h20',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.5'
}
function ic(k,w=22){return '<svg class="ic" aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
// Postales dibujadas en SVG. La silueta y el relieve cambian con la etapa.
function art(city){
 const swiss=['amd','zur'].includes(city),sea=city==='ams',dark='#174858',mid='#317572',gold='#ffba56',red='#e56746',paper='#fff3d9'
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const windows=(x,y,n,m,dx,dy,w=6,h=10,c=dark)=>repeat(n,i=>repeat(m,j=>'<rect x="'+(x+i*dx)+'" y="'+(y+j*dy)+'" width="'+w+'" height="'+h+'" rx="1" fill="'+c+'"/>'))
 const town=repeat(12,i=>{
  let h=[62,94,81,72,106,79,50][i%7]+(sea?30:0),c=[paper,'#e9905c','#e5b46c','#f9d9a0','#c95f42'][i%5]
  return `<g transform="translate(${i*45} ${230-h})"><path fill="${c}" d="M0 0h46v${h}H0Z"/><path fill="${i%3?red:dark}" d="M-3 0L${sea?'23 -39':'6 -13H38'} 49 0Z"/><path fill="#553a3a" opacity=".15" d="M34 0h12v${h}H34Z"/>${windows(7,9,3,Math.floor((h-6)/20),12,20,5,10)}</g>`})
 let monument=''
 if(['bog','rom'].includes(city))monument=`<g transform="translate(269 94)"><path fill="#ba5036" d="M0 28Q50 8 110 24L165 50v98H0Z"/><path fill="#ef9d58" d="M0 29Q55 8 116 23v120H0Z"/><path fill="#f9c87f" d="M0 25Q55 3 119 20v12Q53 15 0 35Z"/>${repeat(3,j=>repeat(8,i=>`<path fill="${i<5?'#8a4434':'#653934'}" d="M${7+i*20} ${60+31*j+(i-2)**2*1.12}v-11a6 7 0 0 1 12 0v11Z"/>`))}<path fill="none" stroke="#ffcb82" stroke-width="4" d="M0 70Q79 45 163 91M0 100Q90 81 163 118"/></g>`
 if(city==='par')monument=`<g fill="${dark}" transform="translate(334 9)"><path fill-rule="evenodd" d="M-2 5h4C6 108 23 160 75 221H42Q0 136-42 221h-33C-25 160-6 108-2 5ZM0 88l-17 64H17Z"/><path stroke="${dark}" stroke-width="6" d="M-38 156H38M-23 119H23M-6 26H6"/><path stroke="${dark}" stroke-width="2" d="M-8 118l26 37M8 118l-26 37"/></g>`
 if(['mad','mun'].includes(city))monument=`<g transform="translate(263 93)"><path fill="#f8cf90" d="M0 44h167v103H0z"/><path fill="${red}" d="M-6 44 81 6l92 38Z"/>${windows(10,52,13,4,12,19)}${[0,124].map(x=>`<g transform="translate(${x} -34)"><path fill="#ffdfac" d="M0 41H40V171H0Z"/><path fill="${mid}" d="M-4 43Q-6 20 20 2Q46 20 44 43Z"/><path stroke="${dark}" stroke-width="3" d="M20 4v-18"/>${windows(7,52,3,5,10,20,5,11)}<circle cx="20" cy="87" r="13" fill="${paper}" stroke="${red}" stroke-width="3"/><path d="M20 79v8l5 2" stroke="${dark}" stroke-width="2" fill="none"/></g>`).join('')}</g>`
 return `<svg class="art" viewBox="0 0 520 260" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
 <circle cx="386" cy="85" r="61" fill="${gold}"/><path fill="${paper}" d="M322 83q10-10 24-8 13-22 34-4 14-4 27 12ZM36 115q14-13 32-10 19-24 45 0 11-1 28 10ZM428 33q10-5 19-5 10-12 24-1 13-1 22 6Z"/>
 <path d="M0 208 90 143 133 151 255 59 319 132 372 109 430 147 520 71V260H0" fill="#79bcb1"/><path d="m186 111 69-52 46 53-43-24-10 12-6-12Z" fill="${paper}"/><path fill="#478e89" d="M0 213 110 168 166 179 273 115 350 157 520 113V260H0Z"/>
 ${swiss?'<path d="M0 255 115 172 180 183 360 13 506 178 520 166V260" fill="#357b80"/><path fill="#f2f7e8" d="m234 132 126-119 105 120-87-65-4 29-23-26-48 49 6-23Z"/>':town+monument}
 <path fill="${mid}" d="M0 240Q140 175 280 221T520 181V260H0Z"/>
 ${repeat(15,i=>`<path fill="${i%2?mid:dark}" transform="translate(${[27,55,161,174,193,209,223,249,429,448,456,469,495,510,520][i]} 235) scale(${0.45+(i*7%5)/6})" d="M-15 1 -6-20h-6l10-21h-5l8-32 10 32H6L16-20H9L20 1Z"/>`)}
 <path fill="${sea?'#257e94':dark}" d="M0 260Q140 197 278 233T520 213V260Z"/>
 ${sea?'<path stroke="#97cac4" stroke-width="3" d="M163 237h49m31 8h89m100-9h50m-125 17h40"/>':''}
 <g transform="translate(102 54) rotate(-13)"><path fill="none" stroke="${dark}" stroke-dasharray="5 6" stroke-width="2.5" d="M-118 80Q-52 85 12 45T117 18"/><path fill="${dark}" d="M109 14h17l-21-32h13l37 32h34q16 0 16 7t-16 7h-34l-37 31h-13l21-31h-20L87 38h-7l8-17-8-19h8Z"/><path fill="${red}" d="m88 14-7-12h7l20 12Z"/></g></svg>`
}
