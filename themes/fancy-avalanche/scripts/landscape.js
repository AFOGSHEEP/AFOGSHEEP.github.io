// Render the wash and the fine threads once at build time, without a live canvas.
hexo.extend.generator.register('landscape', function () {
  const scenes = {
    dujuan: ['#fffaea','#d9ede2','#85b8ac','#39867b','#103f3b','#bc5344'],
    archives: ['#fff4e6','#f4ccbe','#c88c99','#894563','#442848','#d64045'],
    timeline: ['#ebebfc','#d7c9ee','#797dbe','#473875','#152749','#c66699'],
    categories: ['#fbf4e4','#c8e6e0','#7db5bb','#387480','#143b56','#c3595a'],
    tags: ['#fcf1ec','#ebcfed','#aa88c7','#74519d','#352755','#ca466e'],
    about: ['#faf2e3','#cadfec','#88abcb','#446689','#1c3656','#c85262'],
    dusk: ['#ffdaca','#da91a7','#885e92','#443975','#161e48','#ff685b']
  };
  return Object.entries(scenes).map(([name,[paper,mist,iris,ink,deep,red]], scene) => {
    let seed = 512 + scene;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
    const offset = Math.round(44 * Math.sin(scene*1.6));
    const sweep = t => `M-20 266 C285 ${368-170*t} 510 ${-11+290*t+offset} 736 ${155+75*t} S1000 ${-40+440*t} 1150 ${18+175*t}`;
    const strokes = repeat(57,i => {
      const t = i/56;
      return `<path d="${sweep(t)}" stroke="${i%9 ? paper : '#ffdf9a'}" stroke-width="${i%9 ? .48 : 1.1}" opacity="${(.1+rand()*.43).toFixed(2)}"/>`;
    });
    const dust = repeat(170,() => {
      const x = Math.floor(428+rand()*700), y = Math.floor(rand()*310);
      return `<circle cx="${x}" cy="${y}" r="${(.25+rand()**4*1.5).toFixed(1)}" fill="${rand()>.45?'#ffe6a9':'#fff'}" opacity="${(.22+rand()*.75).toFixed(2)}"/>`;
    });
    const flecks = repeat(17,i => {
      const x = Math.floor(558+rand()*505), y = Math.floor(24+rand()*230);
      return `<path transform="translate(${x} ${y}) rotate(${Math.floor(rand()*135)-105}) scale(${(.2+rand()**2*.85).toFixed(2)})" d="M-10 0Q1 -7 11 1Q1 6 -10 0" fill="${i%3?red:'#ffedd4'}" opacity="${(.28+rand()*.69).toFixed(2)}"/>`;
    });
    const data = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 310" preserveAspectRatio="none">
      <defs>
        <linearGradient id="air" x1="0" y1=".8" x2="1" y2=".2">
          <stop stop-color="${paper}"/><stop offset=".44" stop-color="${mist}"/><stop offset=".76" stop-color="${iris}"/><stop offset="1" stop-color="${deep}"/>
        </linearGradient>
        <radialGradient id="light">
          <stop stop-color="#fffbe9"/><stop offset=".48" stop-color="${paper}" stop-opacity=".7"/><stop offset="1" stop-color="${mist}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="silk" x2=".9" y2=".24">
          <stop stop-color="${paper}"/><stop offset=".55" stop-color="${mist}"/><stop offset=".77" stop-color="${ink}"/><stop offset="1" stop-color="${deep}"/>
        </linearGradient>
        <filter id="wash" x="-20%" y="-60%" width="140%" height="220%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".006 .014" numOctaves="4" seed="${scene+15}" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="82" xChannelSelector="R" yChannelSelector="G"/>
          <feGaussianBlur stdDeviation="3"/>
        </filter>
        <filter id="haze"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <path fill="url(#air)" d="M0 0H1100V310H0Z"/>
      <ellipse cx="698" cy="129" rx="340" ry="219" fill="url(#light)"/>
      <g filter="url(#wash)">
        <path d="M294 265Q550 92 685 161T1144 -40V388H294Z" fill="url(#silk)"/>
        <path d="M408 355Q705 112 819 153T1170 -110" fill="none" stroke="${paper}" stroke-width="48" opacity=".36"/>
        <path d="M300 310C580 90 746 430 1150 0V395H300Z" fill="${ink}" opacity=".6"/>
        <path d="M441 376Q740 69 1155 303V390H410Z" fill="${deep}" opacity=".53"/>
        <path d="M415 358C587 333 633 89 960 158Q754 146 732 340Z" fill="${red}" opacity=".44"/>
      </g>
      <path d="M284 296C600 -4 750 396 1130 42L1130 365H284Z" fill="url(#silk)" opacity=".72"/>
      <path d="M436 332C703 92 795 314 1150 139V355Z" fill="${deep}" opacity=".52"/>
      <path d="M363 309C630 132 713 360 1126 85" fill="none" stroke="${red}" stroke-width="27" filter="url(#haze)" opacity=".75"/>
      <g fill="none">${strokes}
        <path d="M210 288C510 40 715 392 1120 59" stroke="#ffdd99" stroke-width="1.2"/>
        <path d="M351 339Q648 89 1120 219" stroke="#fff4cd" opacity=".65" stroke-width=".8"/>
      </g>
      ${dust}${flecks}
    </svg>`;
    return {path:'images/'+name+'.svg',data};
  });
});
