// 暮声 · Build a deterministic waterfront, with a separate reflection for each light.
hexo.extend.generator.register('harbor', () => {
  let seed = 1234
  const random = n => Math.floor((seed = seed * 16807 % 2147483647) / 2147483647 * n)
  const repeat = (n, draw) => Array.from({ length:n }, (_,i) => draw(i)).join('')
  function skyline(base, color, maxHeight, gap) {
    let city = ''
    for (let x = 0; x < 1210;) {
      const w = 9 + random(gap)
      const h = 8 + Math.floor(random(maxHeight) * Math.min(1, Math.abs(x-870)/185))
      const y = base-h
      city += `<path fill="${color}" d="M${x} ${base}v-${h}h${w}v${h}Z"/>`
      if (h>45) city += `<path stroke="${color}" d="M${x+6} ${y}v-13m5 13v-6" stroke-width="2"/>`
      city += `<path stroke="#ffcd96" opacity=".8" stroke-width="1.6" d="${repeat(Math.floor(w*h/128),()=>`M${x+2+random(Math.floor((w-4)/5))*5} ${y+5+random(Math.floor(h/6))*6}h3`)}"/>`
      x += w+random(4)
    }
    return city
  }
  return {path:'images/harbor.svg',data:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" width="1200" height="360" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#152955"/><stop offset=".36" stop-color="#537bc4"/><stop offset=".65" stop-color="#ff936c"/><stop offset=".73" stop-color="#faaf7f"/><stop offset="1" stop-color="#183764"/></linearGradient>
    <radialGradient id="light"><stop stop-color="#fff2aa"/><stop offset="1" stop-color="#ff7952" stop-opacity="0"/></radialGradient>
    <linearGradient id="shade"><stop stop-color="#0c1b38"/><stop offset=".35" stop-color="#122342" stop-opacity=".93"/><stop offset=".67" stop-color="#123263" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="1200" height="360" fill="url(#sky)"/>
  <circle cx="870" cy="168" r="235" fill="url(#light)"/>
  ${repeat(98,()=>`<circle fill="#ffedce" opacity=".68" cx="${random(1200)}" cy="${random(122)}" r=".${3+random(7)}"/>`)}
  <circle cx="870" cy="168" r="65" fill="#fff2bf"/>
  <path fill="#ffbb92" opacity=".65" d="M535 137l195-4 23 3 88 1zM864 177l123-4 98 4zM761 193l104-2 80 3zM931 95l93-4 112 3z"/>
  <path fill="#576b9d" d="M0 210L480 125 630 188 701 166 815 220 917 202 999 167 1024 172 1160 112 1200 127V254H0Z"/>
  ${skyline(242,'#38507f',68,18)}
  ${skyline(253,'#142c55',99,32)}
  <path fill="#101f40" d="M1000 251l30-80 8-67 3-52 3 52 8 67 30 80h-15l-26-65-26 65Z"/>
  <path stroke="#122544" stroke-width="5" d="M1028 123h26m-33 50h40m-42 51h45"/>
  <path stroke="#ff967a" stroke-width="3" d="M1031 123h20m-28 49h36m-18-119v-6"/>
  <path fill="#102a54" d="M0 248h1200v12H0z"/>
  <path stroke="#ffd5a3" stroke-width="2" d="${repeat(100,()=>`M${random(1200)} 254h${random(9)}`)}"/>
  ${repeat(190,i=>`<path stroke="${i%3?'#30204c':'#ffc298'}" opacity=".42" d="M${random(1200)} ${261+random(99)}h${6+random(65)}"/>`)}
  ${repeat(40,i=>`<path stroke="#ffe7a7" opacity=".7" stroke-width="2" d="M${815+random(71)} ${262+i*2}h${5+random(71)}"/>`)}
  <path fill="none" stroke="#322141" stroke-width="2" d="M705 91q10-2 15 6 2-9 14-12m14-15q6 0 10 4 2-6 9-7m-107 49q7-1 12 5 1-7 9-9"/>
  <rect width="1200" height="360" fill="url(#shade)"/></svg>`}
})
