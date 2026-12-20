/* ---------- Data ---------- */
const SHADES = [
  {hex:'#F6E0CE', name:'Fair'},
  {hex:'#EFCDB0', name:'Light'},
  {hex:'#E3B791', name:'Light-medium'},
  {hex:'#D49C6F', name:'Medium'},
  {hex:'#B97C52', name:'Tan'},
  {hex:'#96603A', name:'Brown'},
  {hex:'#6F4428', name:'Deep brown'},
  {hex:'#4A2C1B', name:'Deep'}
];

/* [name, hex, minShade, maxShade] shade numbers 1 to 8, most flattering first */
const SUIT = {
  warm:[
    ['Coral','#E8765F',1,5],['Teal','#1F7A7A',1,8],['Mustard','#D9A21B',2,8],
    ['Olive','#6F7A34',2,8],['Rust','#B5472A',3,8],['Warm red','#C8372D',1,8],
    ['Peach','#F2A486',1,4],['Forest green','#2E6B3E',2,8],['Marigold','#F2B01E',4,8],
    ['Salmon pink','#F08A7A',1,3],['Warm sage','#9AA77A',1,4],['Camel','#B98652',1,4],['Ivory','#F3EAD3',5,8]
  ],
  cool:[
    ['Royal blue','#2B4DB8',1,8],['Emerald','#0E8A5F',1,8],['Rose pink','#D9457A',1,8],
    ['Plum','#6B2D5C',1,8],['Ruby','#A5122F',1,8],['Lavender','#A99BD6',1,5],
    ['Navy','#1B2A5A',1,6],['Icy pink','#F0B8CC',1,4],['Magenta','#B5179E',4,8],
    ['Sky blue','#7FB3E6',1,5],['Cool gray','#8A93A6',1,5],['Bright white','#FAFAFA',6,8]
  ],
  neutral:[
    ['Teal','#1F7A7A',1,8],['Burgundy','#7A1F3A',1,8],['Jade','#2B9E7A',1,8],
    ['Cobalt','#1F5FBF',1,8],['Berry','#9C2A68',1,8],['Dusty rose','#C98A9A',1,5],
    ['Soft coral','#EE7F6E',1,6],['Forest green','#2F6B4F',2,8],['Hot pink','#E0338C',4,8],
    ['Periwinkle','#8A93D6',1,5],['Mauve','#9B6F8A',1,5],['Tangerine','#E86A24',5,8],['Soft white','#F4F1EE',5,8]
  ]
};

const PANTS = {
  warm:   [['Khaki','#C3A57A'],['Olive','#6B6B3A'],['Chocolate brown','#5A3A2A'],['Cream','#EDE3CC']],
  cool:   [['Navy','#1F2A44'],['Charcoal','#3A3D45'],['Gray','#8A8F98'],['Black','#1A1A1A']],
  neutral:[['Navy','#1F2A44'],['Khaki','#C3A57A'],['Charcoal','#3A3D45'],['Stone','#CFC6B8']]
};

const CAREFUL = {
  warm:[['Icy blue','#BFD9EE'],['Silver gray','#A9AEB5']],
  cool:[['Orange','#E8742A'],['Mustard','#D9A21B']],
  neutral:[['Neon lime','#C8E83A'],['Muddy khaki','#9C9468']]
};

const OCCASIONS = ['All','Casual','Office','Party','Wedding'];

/* Women */
const DRESSES = [
  {name:'A-line dress',   shape:'aline',   occ:['Casual','Party']},
  {name:'Wrap dress',     shape:'wrap',    occ:['Casual','Office','Party']},
  {name:'Flowy maxi',     shape:'maxi',    occ:['Casual','Party']},
  {name:'Tailored sheath',shape:'sheath',  occ:['Office','Party']},
  {name:'Anarkali',       shape:'anarkali',occ:['Wedding','Party']},
  {name:'Kurta set',      shape:'kurta',   occ:['Casual','Office']},
  {name:'Evening gown',   shape:'maxi',    occ:['Wedding','Party']},
  {name:'Fit-and-flare',  shape:'aline',   occ:['Party','Wedding']},
  {name:'Sleeved sheath', shape:'sheath',  occ:['Office','Wedding']}
];

const TYPES = {
  wrap:    {name:'Wrap dress',   why:'The V neckline frames your face and shows off your best colors.'},
  aline:   {name:'A-line dress', why:'An easy, balanced shape for every occasion.'},
  maxi:    {name:'Flowy maxi',   why:'Long, unbroken color lets your palette be the star.'},
  sheath:  {name:'Sheath dress', why:'Clean lines put a bold color in focus. Great for office and events.'},
  anarkali:{name:'Anarkali',     why:'A fitted top with a flared skirt, lovely for weddings and festivals.'},
  kurta:   {name:'Kurta set',    why:'Comfortable and polished, with a solid color that shows off your tone.'}
};

const BODIES = {
  none:     {label:'Not sure',          shapes:['wrap','aline','anarkali','sheath','maxi','kurta'], note:''},
  hourglass:{label:'Hourglass',         shapes:['wrap','sheath','aline'],       note:'Styles that follow your waist show your shape best.'},
  pear:     {label:'Pear',              shapes:['aline','anarkali','wrap'],     note:'Flared skirts balance the hips and draw the eye upward.'},
  apple:    {label:'Apple',             shapes:['wrap','anarkali','kurta'],     note:'Wraps and flowy styles skim the middle and highlight your neckline.'},
  rectangle:{label:'Rectangle',         shapes:['wrap','aline','anarkali'],     note:'Wraps and flared styles create a softer waist.'},
  inverted: {label:'Inverted triangle', shapes:['aline','maxi','anarkali'],     note:'Flared skirts add balance below the waist.'}
};

/* Men */
const MEN_TYPES = {
  shirt: {name:'Formal shirt', bottom:'pants',  label:'trousers', why:'A well-fitted shirt in your colors is the easiest way to look sharp.'},
  polo:  {name:'Polo',         bottom:'pants',  label:'chinos',   why:'Smart-casual and easy. Solid colors show your tone best.'},
  tee:   {name:'T-shirt',      bottom:'pants',  label:'jeans',    why:'Simple and comfortable. The color near your face does the work.'},
  mkurta:{name:'Kurta',        bottom:'pyjama', label:'pyjama',   why:'Great for festivals and weddings. Rich colors really suit you.'}
};
const MEN_ORDER = ['shirt','polo','tee','mkurta'];
const MEN_OUTFITS = [
  {name:'Formal shirt', top:'shirt',  kind:'trousers', occ:['Office','Wedding']},
  {name:'Oxford shirt', top:'shirt',  kind:'chinos',   occ:['Casual','Office']},
  {name:'Polo',         top:'polo',   kind:'chinos',   occ:['Casual']},
  {name:'Casual shirt', top:'shirt',  kind:'jeans',    occ:['Casual','Party']},
  {name:'Kurta',        top:'mkurta', kind:'pyjama',   occ:['Wedding','Party','Casual']},
  {name:'T-shirt',      top:'tee',    kind:'jeans',    occ:['Casual']},
  {name:'Party shirt',  top:'shirt',  kind:'trousers', occ:['Party','Wedding']}
];

/* ---------- State ---------- */
const state = {gender:'women', shade:3, undertone:'warm', color:null, occasion:'All', body:'none', sampled:null, fromSelfie:false};
let currentSlide = 1;
const totalSlides = 6;
const isMen = () => state.gender === 'men';

/* ---------- Helpers ---------- */
function lum(hex){
  const n = parseInt(hex.slice(1),16);
  const r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  return (0.299*r + 0.587*g + 0.114*b)/255;
}
const textOn = hex => lum(hex) > 0.6 ? '#2B1B30' : '#FFFFFF';
const detail = hex => lum(hex) > 0.55 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.32)';

function palette(){
  const d = state.shade + 1;
  return SUIT[state.undertone].filter(c => d >= c[2] && d <= c[3]).slice(0,6);
}
function allHex(name){
  for (const u in SUIT){ const c = SUIT[u].find(x => x[0] === name); if (c) return c[1]; }
  for (const u in PANTS){ const c = PANTS[u].find(x => x[0] === name); if (c) return c[1]; }
  return '#999999';
}
function recShapes(){ return BODIES[state.body].shapes; }

function pickBottom(topHex, i, kind){
  if (kind === 'jeans') return ['Denim blue', '#3F5F8F'];
  const list = PANTS[state.undertone];
  for (let k = 0; k < list.length; k++){
    const c = list[(i + k) % list.length];
    if (Math.abs(lum(c[1]) - lum(topHex)) > 0.18) return c;
  }
  return list[i % list.length];
}

/* ---------- Drawing ---------- */
function svgWrap(inner){
  return `<svg viewBox="0 0 120 204" role="img" aria-hidden="true">${inner}</svg>`;
}
function menPart(shape, c, d){
  const dots = ys => ys.map(y => `<circle cx="60" cy="${y}" r="1.8" fill="${d}"/>`).join('');
  switch(shape){
    case 'shirt':
      return `<path d="M38 14 L50 10 L60 22 L70 10 L82 14 L108 80 L96 86 L84 52 L84 104 L36 104 L36 52 L24 86 L12 80 Z" fill="${c}"/>
        <path d="M50 10 L60 22 L54 28 L44 16 Z M70 10 L60 22 L66 28 L76 16 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>
        <path d="M60 22 L60 104" stroke="${d}" stroke-width="2" fill="none"/>${dots([40,58,76,94])}`;
    case 'polo':
      return `<path d="M38 14 L50 12 L60 24 L70 12 L82 14 L102 40 L92 54 L84 46 L84 104 L36 104 L36 46 L28 54 L18 40 Z" fill="${c}"/>
        <path d="M50 12 L60 24 L54 28 L44 16 Z M70 12 L60 24 L66 28 L76 16 Z" fill="${c}" stroke="${d}" stroke-width="1.5"/>
        <path d="M60 24 L60 52" stroke="${d}" stroke-width="2" fill="none"/>${dots([34,44])}`;
    case 'tee':
      return `<path d="M38 14 Q60 30 82 14 L102 40 L92 54 L84 46 L84 104 L36 104 L36 46 L28 54 L18 40 Z" fill="${c}"/>
        <path d="M42 16 Q60 32 78 16" stroke="${d}" stroke-width="2" fill="none"/>`;
    case 'mkurta':
      return `<path d="M38 14 Q60 30 82 14 L108 80 L96 86 L86 56 L90 142 L30 142 L34 56 L24 86 L12 80 Z" fill="${c}"/>
        <path d="M60 26 L60 72" stroke="${d}" stroke-width="2" fill="none"/>${dots([36,50,64])}`;
    case 'pants':
      return `<path d="M36 102 L84 102 L88 200 L66 200 L60 128 L54 200 L32 200 Z" fill="${c}"/>
        <path d="M36 108 L84 108" stroke="${d}" stroke-width="2" fill="none"/>
        <path d="M60 108 L60 128" stroke="${d}" stroke-width="2" fill="none"/>`;
    case 'pyjama':
      return `<path d="M36 142 L84 142 L82 200 L64 200 L60 162 L56 200 L38 200 Z" fill="${c}"/>`;
  }
  return '';
}
function outfitSVG(topShape, topHex, botShape, botHex){
  return svgWrap(menPart(botShape, botHex, detail(botHex)) + menPart(topShape, topHex, detail(topHex)));
}
function dressSVG(shape, c){
  const d = detail(c);
  if (['shirt','polo','tee'].includes(shape)) return svgWrap(`<g transform="translate(0 43)">${menPart(shape, c, d)}</g>`);
  if (shape === 'mkurta') return svgWrap(`<g transform="translate(0 24)">${menPart(shape, c, d)}</g>`);
  if (shape === 'pants')  return svgWrap(`<g transform="translate(0 -49)">${menPart(shape, c, d)}</g>`);

  const straps = `<path d="M44 28 L46 6 M76 28 L74 6" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  let body = '';
  switch(shape){
    case 'aline':
      body = straps + `<path d="M42 28 Q60 44 78 28 L84 74 L102 182 Q60 196 18 182 L36 74 Z" fill="${c}"/>
        <path d="M36 74 L84 74" stroke="${d}" stroke-width="2" fill="none"/>`;
      break;
    case 'maxi':
      body = straps + `<path d="M42 28 Q60 44 78 28 L82 82 L98 196 Q60 202 22 196 L38 82 Z" fill="${c}"/>
        <path d="M38 82 L82 82" stroke="${d}" stroke-width="2" fill="none"/>`;
      break;
    case 'wrap':
      body = `<path d="M38 26 L60 76 L82 26 L88 80 L104 178 Q60 192 16 178 L32 80 Z" fill="${c}"/>
        <path d="M60 76 L94 134" stroke="${d}" stroke-width="2" fill="none"/>
        <path d="M32 80 L88 80" stroke="${d}" stroke-width="2" fill="none"/>`;
      break;
    case 'sheath':
      body = `<path d="M42 24 L26 52 L37 60 L42 42 L38 74 L42 156 Q60 162 78 156 L82 74 L78 42 L83 60 L94 52 L78 24 Q60 38 42 24 Z" fill="${c}"/>
        <path d="M38 74 L82 74" stroke="${d}" stroke-width="2" fill="none"/>`;
      break;
    case 'anarkali':
      body = `<path d="M44 24 L22 96 L31 100 L46 56 L40 66 L12 192 Q60 204 108 192 L80 66 L74 56 L89 100 L98 96 L76 24 Q60 38 44 24 Z" fill="${c}"/>
        <path d="M40 66 L80 66" stroke="${d}" stroke-width="2" fill="none"/>
        <path d="M44 26 Q70 70 96 120" stroke="${d}" stroke-width="3" fill="none"/>`;
      break;
    case 'kurta':
      body = `<path d="M42 24 Q60 38 78 24 L90 104 L30 104 Z" fill="${c}"/>
        <path d="M40 104 L80 104 L88 194 L66 194 L60 134 L54 194 L32 194 Z" fill="${c}" opacity=".82"/>
        <path d="M60 36 L60 86" stroke="${d}" stroke-width="2" fill="none"/>`;
      break;
  }
  return svgWrap(body);
}

/* ---------- Slide Navigation ---------- */
function updateSlides(){
  document.querySelectorAll('.slide').forEach((s,i)=>{
    s.classList.toggle('active', i+1 === currentSlide);
  });
  document.getElementById('prevBtn').disabled = currentSlide === 1;
  document.getElementById('nextBtn').disabled = currentSlide === totalSlides;
  document.getElementById('nextBtn').textContent = currentSlide === totalSlides ? 'Complete' : 'Next →';
  document.querySelectorAll('.dot-indicator').forEach((d,i)=>{
    d.classList.toggle('active', i+1 === currentSlide);
  });
  renderAll();
}

function goToSlide(n){
  if (n < 1 || n > totalSlides) return;
  currentSlide = n;
  updateSlides();
}

function nextSlide(){
  if (currentSlide < totalSlides) goToSlide(currentSlide + 1);
}

function prevSlide(){
  if (currentSlide > 1) goToSlide(currentSlide - 1);
}

function buildDots(){
  const container = document.getElementById('slideDots');
  container.innerHTML = '';
  for (let i = 1; i <= totalSlides; i++){
    const d = document.createElement('div');
    d.className = 'dot-indicator' + (i === 1 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    container.appendChild(d);
  }
}

document.getElementById('nextBtn').onclick = nextSlide;
document.getElementById('prevBtn').onclick = prevSlide;

/* ---------- Render ---------- */
function renderGender(){
  const el = document.getElementById('gender');
  el.innerHTML = '';
  [['women','Women'],['men','Men']].forEach(([k,label])=>{
    const b = document.createElement('button');
    b.textContent = label;
    b.setAttribute('aria-pressed', k === state.gender);
    b.onclick = () => { state.gender = k; state.color = null; renderAll(); };
    el.appendChild(b);
  });
}

function renderStrip(){
  const el = document.getElementById('strip');
  el.innerHTML = '';
  SHADES.forEach((s,i)=>{
    const b = document.createElement('button');
    b.className = 'band';
    b.style.background = s.hex;
    b.style.color = textOn(s.hex);
    b.setAttribute('aria-pressed', i === state.shade);
    b.setAttribute('aria-label', `Shade ${i+1}, ${s.name}`);
    b.innerHTML = `<span class="label">Shade ${i+1}<small>${s.name}</small></span>`;
    b.onclick = () => { state.shade = i; state.color = null; state.fromSelfie = false; state.sampled = null; renderAll(); };
    el.appendChild(b);
  });
}

function renderUndertone(){
  const el = document.getElementById('undertone');
  el.innerHTML = '';
  ['warm','cool','neutral'].forEach(u=>{
    const b = document.createElement('button');
    b.textContent = u[0].toUpperCase() + u.slice(1);
    b.setAttribute('aria-pressed', u === state.undertone);
    b.onclick = () => { state.undertone = u; state.color = null; state.fromSelfie = false; state.sampled = null; renderAll(); };
    el.appendChild(b);
  });
}

function renderMatch(){
  const s = SHADES[state.shade];
  document.getElementById('matchDot').style.background = state.sampled || s.hex;
  const u = state.undertone;
  document.getElementById('matchText').textContent =
    `${s.name} skin with a ${u} undertone` + (state.fromSelfie ? '' : ' (you can change this below)');
  const why = {
    warm:'Golden, earthy colors echo the warm glow in your skin.',
    cool:'Blue-based colors match the cool rose in your skin.',
    neutral:'Your skin sits between warm and cool, so both families work. These have the most glow.'
  }[u];
  const d = state.shade + 1;
  const depth = d <= 3 ? ' Mid to rich shades give you contrast, while very pale ones can fade into your skin.'
              : d <= 5 ? ' You can carry both bright and muted shades.'
              : ' Bright and light colors stand out beautifully against deeper skin.';
  document.getElementById('why').textContent = why + depth;
}

function renderPalette(){
  const el = document.getElementById('swatches');
  el.innerHTML = '';
  palette().forEach(c=>{
    const b = document.createElement('button');
    b.className = 'sw';
    b.style.background = c[1];
    b.style.color = textOn(c[1]);
    if (lum(c[1]) > 0.9) b.style.boxShadow = 'inset 0 0 0 1px rgba(0,0,0,.15)';
    b.textContent = c[0];
    b.setAttribute('aria-pressed', state.color === c[1]);
    b.onclick = () => { state.color = state.color === c[1] ? null : c[1]; renderPalette(); renderTypes(); renderDresses(); renderFinalSwatches(); };
    el.appendChild(b);
  });
  const list = CAREFUL[state.undertone].concat([['Close to your own shade', SHADES[state.shade].hex]]);
  document.getElementById('careful').innerHTML =
    list.map(c => `<div><i style="background:${c[1]}"></i>${c[0]}</div>`).join('');
}

function renderBody(){
  const el = document.getElementById('body');
  const note = document.getElementById('bodyNote');
  el.hidden = note.hidden = isMen();
  if (isMen()) return;
  el.innerHTML = '';
  Object.keys(BODIES).forEach(k=>{
    const b = document.createElement('button');
    b.textContent = BODIES[k].label;
    b.setAttribute('aria-pressed', k === state.body);
    b.onclick = () => { state.body = k; renderBody(); renderTypes(); renderDresses(); };
    el.appendChild(b);
  });
  note.textContent = BODIES[state.body].note;
}

function renderTitles(){
  const men = isMen();
  document.getElementById('typesTitle').textContent = men ? 'Shirt and pant styles to try' : 'Dress styles to try';
  document.getElementById('typesHint').textContent = men
    ? 'Skin tone decides your colors. Keep your best color near your face (the shirt) and let pants stay neutral.'
    : 'Skin tone decides your colors. Dress shape depends more on your body, so tell us yours if you like.';
  document.getElementById('tipsTitle').textContent = men ? 'Fabric, pants and accessories' : 'Fabric, prints and jewelry';
  document.getElementById('gridTitle').textContent = men ? 'Outfits for you' : 'Dresses for you';
}

function renderTypes(){
  const pal = palette();
  const picked = state.color ? pal.find(p => p[1] === state.color) : null;
  const grid = document.getElementById('typeGrid');
  if (isMen()){
    grid.innerHTML = MEN_ORDER.map((k,i)=>{
      const t = MEN_TYPES[k];
      const top = picked || pal[i % pal.length];
      const bot = pickBottom(top[1], i, t.label === 'jeans' ? 'jeans' : 'plain');
      return `<article class="type">
        <div class="art" style="background:color-mix(in srgb, ${top[1]} 16%, #ffffff)">${outfitSVG(k, top[1], t.bottom, bot[1])}</div>
        <h3>${t.name}</h3>
        <p>${t.why}</p>
      </article>`;
    }).join('');
    return;
  }
  grid.innerHTML = recShapes().map((shape,i)=>{
    const col = picked || pal[i % pal.length];
    const t = TYPES[shape];
    return `<article class="type">
      <div class="art" style="background:color-mix(in srgb, ${col[1]} 16%, #ffffff)">${dressSVG(shape, col[1])}</div>
      <h3>${t.name}</h3>
      <p>${t.why}</p>
    </article>`;
  }).join('');
}

function renderTips(){
  const d = state.shade + 1;
  const fabric = d <= 3 ? 'Soft matte fabrics like cotton, linen and chiffon. Very shiny pale fabrics can wash you out.'
               : d <= 5 ? 'Cotton, linen and silk blends all work well.'
               : 'Silk, satin and rich cottons in bold colors will glow on your skin.';
  const metal = {warm:'Gold and rose-gold jewelry or watches suit you best.',
                 cool:'Silver and white-gold jewelry or watches suit you best.',
                 neutral:'Both gold and silver work for you.'}[state.undertone];
  let html;
  if (isMen()){
    const pants = PANTS[state.undertone].map(p => p[0].toLowerCase()).join(', ');
    html = `<p><b>Fabric.</b> ${fabric}</p>
            <p><b>Pants.</b> These pair well with your colors: ${pants}.</p>
            <p><b>Accessories.</b> ${metal}</p>`;
  } else {
    const prints = {warm:'Earthy prints in rust, olive and gold tones.',
                    cool:'Cool-toned florals in blues, pinks and purples.',
                    neutral:'Most prints work. Pick ones that include a color from your palette.'}[state.undertone];
    html = `<p><b>Fabric.</b> ${fabric}</p><p><b>Jewelry.</b> ${metal}</p><p><b>Prints.</b> ${prints}</p>`;
  }
  document.getElementById('tips').innerHTML = html;
}

function renderFilters(){
  const el = document.getElementById('filters');
  el.innerHTML = '';
  OCCASIONS.forEach(o=>{
    const b = document.createElement('button');
    b.textContent = o;
    b.setAttribute('aria-pressed', o === state.occasion);
    b.onclick = () => { state.occasion = o; renderFilters(); renderDresses(); };
    el.appendChild(b);
  });
}

function renderPhotos(list){
  const grid = document.getElementById('grid');
  grid.innerHTML = list.map((d,i) => `<article class="dress">
    <div class="art photo"><img src="${d.file}" alt="${d.name}" loading="lazy" data-i="${i}"></div>
    <h3>${d.name}</h3>
    <p>${d.color}, ${d.occasion.join(', ')}</p>
    ${d.credit ? `<p class="credit">Photo: ${d.credit}</p>` : ''}
  </article>`).join('');
  grid.querySelectorAll('img').forEach(img => {
    img.onerror = () => {
      const d = list[+img.dataset.i];
      const hex = allHex(d.color);
      const fallback = d.gender === 'men' ? (d.type === 'pants' ? 'pants' : 'shirt') : 'aline';
      const box = img.parentElement;
      box.classList.remove('photo');
      box.style.background = `color-mix(in srgb, ${hex} 16%, #ffffff)`;
      box.innerHTML = dressSVG(d.shape || fallback, hex);
    };
  });
}

function renderIdeas(pal){
  const grid = document.getElementById('grid');
  const picked = state.color ? pal.find(p => p[1] === state.color) : null;

  if (isMen()){
    const list = MEN_OUTFITS.filter(o => state.occasion === 'All' || o.occ.includes(state.occasion));
    if (!list.length){ grid.innerHTML = '<p class="empty">No outfits for this occasion yet.</p>'; return; }
    grid.innerHTML = list.map(o=>{
      const i = MEN_OUTFITS.indexOf(o);
      const top = picked || pal[i % pal.length];
      const bot = pickBottom(top[1], i, o.kind === 'jeans' ? 'jeans' : 'plain');
      const botShape = o.kind === 'pyjama' ? 'pyjama' : 'pants';
      return `<article class="dress">
        <div class="art" style="background:color-mix(in srgb, ${top[1]} 16%, #ffffff)">${outfitSVG(o.top, top[1], botShape, bot[1])}</div>
        <h3>${top[0]} ${o.name.toLowerCase()}</h3>
        <p>With ${bot[0].toLowerCase()} ${o.kind}</p>
        <p>${o.occ.join(', ')}</p>
      </article>`;
    }).join('');
    return;
  }

  const shapes = recShapes();
  const list = DRESSES.filter(d => shapes.includes(d.shape) && (state.occasion === 'All' || d.occ.includes(state.occasion)));
  if (!list.length){ grid.innerHTML = '<p class="empty">No dresses for this style and occasion yet.</p>'; return; }
  grid.innerHTML = list.map(d=>{
    const col = picked || pal[DRESSES.indexOf(d) % pal.length];
    return `<article class="dress">
      <div class="art" style="background:color-mix(in srgb, ${col[1]} 16%, #ffffff)">${dressSVG(d.shape, col[1])}</div>
      <h3>${col[0]} ${d.name.toLowerCase()}</h3>
      <p>${d.occ.join(', ')}</p>
    </article>`;
  }).join('');
}

function renderDresses(){
  const pal = palette();
  const names = state.color ? pal.filter(p => p[1] === state.color).map(p => p[0]) : pal.map(p => p[0]);
  const occOk = d => state.occasion === 'All' || d.occasion.includes(state.occasion);
  const catalog = window.DRESS_CATALOG || [];
  let real;
  if (isMen()){
    const pantNames = PANTS[state.undertone].map(p => p[0]);
    real = catalog.filter(d => d.gender === 'men' && occOk(d) &&
      (d.type === 'pants' ? pantNames.includes(d.color) : names.includes(d.color)));
  } else {
    const shapes = recShapes();
    real = catalog.filter(d => d.gender !== 'men' && names.includes(d.color) && occOk(d) &&
      (!d.shape || shapes.includes(d.shape)));
  }
  if (real.length) { renderPhotos(real); return; }
  renderIdeas(pal);
}

function renderFinalSwatches(){
  const el = document.getElementById('finalSwatches');
  el.innerHTML = '';
  palette().forEach(c=>{
    const b = document.createElement('button');
    b.className = 'sw';
    b.style.background = c[1];
    b.style.color = textOn(c[1]);
    if (lum(c[1]) > 0.9) b.style.boxShadow = 'inset 0 0 0 1px rgba(0,0,0,.15)';
    b.textContent = c[0];
    b.style.pointerEvents = 'none';
    el.appendChild(b);
  });
}

function renderAll(){
  if (currentSlide === 1) renderGender();
  if (currentSlide === 2) { renderStrip(); renderUndertone(); }
  if (currentSlide === 3) { renderMatch(); renderPalette(); }
  if (currentSlide === 4) { renderTitles(); renderBody(); renderTypes(); renderTips(); }
  if (currentSlide === 5) { renderFilters(); renderDresses(); }
  if (currentSlide === 6) renderFinalSwatches();
}

/* ---------- Selfie detection ---------- */
const API = 'http://localhost:8000';
const selfieInput = document.getElementById('selfie');
const selfieStatus = document.getElementById('selfieStatus');
let analysisRunning = false;

async function checkServer() {
  try {
    const res = await fetch(API + '/health', {method:'GET'});
    return res.ok;
  } catch (e) {
    return false;
  }
}

document.getElementById('uploadBtn').onclick = () => selfieInput.click();

selfieInput.onchange = () => {
  const f = selfieInput.files[0];
  if (f) analyze(f);
  selfieInput.value = '';
};

async function analyze(file) {
  if (analysisRunning) return;
  analysisRunning = true;

  // Check server first
  const serverOk = await checkServer();
  if (!serverOk) {
    selfieStatus.textContent = "Detection server isn't running. Start it with: python -m uvicorn main:app --port 8000";
    analysisRunning = false;
    return;
  }

  const prevStatus = selfieStatus.textContent;
  selfieStatus.textContent = 'Analyzing your photo...';
  selfieStatus.style.color = '#8C7A6A';

  const body = new FormData();
  body.append('file', file);
  try {
    const res = await fetch(API + '/analyze', {method:'POST', body});
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Could not analyze that photo.');

    state.shade = data.shade_index;
    state.undertone = data.undertone;
    state.color = null;
    state.sampled = data.sampled_hex;
    state.fromSelfie = true;
    renderAll();

    selfieStatus.textContent = data.warning ? data.warning : 'Done! Your results are below.';
    selfieStatus.style.color = '#5A4A3A';

    // Auto-advance to results slide
    setTimeout(() => goToSlide(3), 800);
  } catch (err) {
    selfieStatus.textContent = err instanceof TypeError
      ? "Can't reach the detection server. Is it running on port 8000?"
      : err.message;
    selfieStatus.style.color = '#C98E6B';
  } finally {
    analysisRunning = false;
  }
}

/* ---------- Take a selfie with the webcam ---------- */
const cam = document.getElementById('cam');
const camVideo = document.getElementById('camVideo');
let camStream = null;

async function openCam() {
  try {
    camStream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}, audio:false});
    camVideo.srcObject = camStream;
    cam.hidden = false;
    selfieStatus.textContent = '';
  } catch (e) {
    selfieStatus.textContent = 'Camera not available. Allow camera access in the browser, or use Upload a photo.';
  }
}
function closeCam() {
  if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  cam.hidden = true;
}
document.getElementById('camBtn').onclick = openCam;
document.getElementById('closeCam').onclick = closeCam;
document.getElementById('snapBtn').onclick = () => {
  const canvas = document.createElement('canvas');
  canvas.width = camVideo.videoWidth;
  canvas.height = camVideo.videoHeight;
  canvas.getContext('2d').drawImage(camVideo, 0, 0);
  closeCam();
  canvas.toBlob(blob => {
    if (blob) analyze(new File([blob], 'selfie.jpg', {type:'image/jpeg'}));
  }, 'image/jpeg', 0.92);
};
document.getElementById('restartBtn').onclick = () => {
  state.gender = 'women';
  state.shade = 3;
  state.undertone = 'warm';
  state.color = null;
  state.sampled = null;
  state.fromSelfie = false;
  currentSlide = 1;
  goToSlide(1);
};

/* ---------- Init ---------- */
buildDots();
updateSlides();
