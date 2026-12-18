// The engine: a sideways architecture board in a native scroller. One card per tier, real logos, and each habit drawn on the tier it belongs to.
// The stack shown is the one Helm (the SDR Toolkit) runs on.
const logo = (file, name) => `<li class="sv-chip"><img src="/services/logos/${file}.svg" alt="" width="18" height="18" loading="lazy" />${name}</li>`
const tile = (art, text, cls = '') => `<figure class="en-tile ${cls}"><div class="en-art" aria-hidden="true">${art}</div><figcaption>${text}</figcaption></figure>`
const svg = (body, box = '0 0 120 70') => `<svg viewBox="${box}" focusable="false">${body}</svg>`

const ART = {
  users: svg(`<rect x="8" y="12" width="62" height="42" rx="5" class="f"/><path d="M8 22h62" /><circle cx="15" cy="17" r="1.6" class="k"/><circle cx="21" cy="17" r="1.6" class="k"/><rect x="16" y="29" width="30" height="5" rx="2.5" class="s"/><rect x="16" y="39" width="44" height="5" rx="2.5" class="p"/>
    <rect x="82" y="8" width="28" height="52" rx="6" class="f"/><rect x="88" y="18" width="16" height="5" rx="2.5" class="s"/><rect x="88" y="28" width="16" height="16" rx="3" class="t"/><path d="M92 54h8"/>`),
  typed: svg(`<rect x="8" y="10" width="104" height="50" rx="6" class="f"/><path d="M18 24h26M18 35h44M18 46h34" class="w"/><path d="M84 30l7 8 14-17" class="ok"/>`),
  fast: svg(`<rect x="42" y="4" width="36" height="62" rx="7" class="f"/><rect x="49" y="16" width="22" height="6" rx="3" class="s"/><rect x="49" y="30" width="22" height="18" rx="3" class="p"/><rect x="49" y="54" width="22" height="5" rx="2.5" class="p"/><rect x="49" y="54" width="22" height="5" rx="2.5" class="t en-fill"/>
    <path d="M14 26h18M8 36h24M16 46h16" class="w"/>`),
  keys: svg(`<rect x="10" y="18" width="46" height="34" rx="7" class="f"/><text x="33" y="40" text-anchor="middle" class="tx">Tab</text><rect x="68" y="14" width="44" height="42" rx="7" class="p"/><rect x="74" y="20" width="32" height="30" rx="5" class="ring"/><path d="M82 35h16" class="w"/>`),
  states: svg(`<rect x="6" y="12" width="32" height="46" rx="5" class="f"/><circle cx="22" cy="32" r="7" class="p"/><path d="M14 48h16" class="w"/>
    <rect x="44" y="12" width="32" height="46" rx="5" class="f"/><path d="M51 26h18M51 35h18M51 44h10" class="w dim"/><circle cx="60" cy="35" r="7" class="spin"/>
    <rect x="82" y="12" width="32" height="46" rx="5" class="f"/><path d="M98 24v14" class="bad"/><circle cx="98" cy="46" r="1.8" class="badf"/>`),
  browsers: svg([0, 1, 2].map((i) => `<rect x="${6 + i * 38}" y="14" width="32" height="42" rx="5" class="f"/><path d="M${6 + i * 38} 24h32"/><path d="M${15 + i * 38} 40l5 6 9-11" class="ok"/>`).join('')),
  copies: svg([0, 1, 2].map((i) => `<g class="${i ? `en-lv en-lv${i}` : ''}"><rect x="14" y="${48 - i * 20}" width="92" height="16" rx="4" class="${i ? 's' : 'f'}"/><circle cx="24" cy="${56 - i * 20}" r="2.4" class="okf"/><path d="M34 ${56 - i * 20}h30" class="w"/><path d="M88 ${52 - i * 20}v8M94 ${52 - i * 20}v8M100 ${52 - i * 20}v8" class="w thin"/></g>`).join('')),
  breaker: svg(`<path d="M6 35h36" class="w"/><circle cx="44" cy="35" r="4" class="f"/><path d="M46 33l24-14" class="w"/><circle cx="76" cy="35" r="4" class="f"/><path d="M80 35h10" class="w"/><path d="M96 14l18 6v14c0 12-8 20-18 24-10-4-18-12-18-24V20z" class="s" transform="translate(0 0) scale(.62) translate(64 20)"/>
    <path d="M18 54a8 8 0 1 1 8 8" class="w thin"/><path d="M24 66l2-4 4 2" class="w thin"/>`),
  offload: svg(`<path d="M6 24h62" class="w"/><path d="M60 18l8 6-8 6" class="w"/><path d="M34 24c0 22 14 26 30 26" class="w dash"/><rect x="70" y="40" width="12" height="18" rx="3" class="t"/><rect x="86" y="40" width="12" height="18" rx="3" class="t"/><rect x="102" y="40" width="12" height="18" rx="3" class="p"/><rect x="74" y="12" width="40" height="18" rx="5" class="f"/><path d="M82 21l5 5 10-10" class="ok"/>`),
  queue: svg(`<rect x="6" y="20" width="108" height="30" rx="15" class="f"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${16 + i * 19}" y="27" width="13" height="16" rx="3" class="${i < 3 ? 't' : 'p'} en-job" style="--i:${i}"/>`).join('')}<path d="M100 60l10-6-10-6" class="w"/>`),
  pool: svg(`${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M6 ${10 + i * 10}C40 ${10 + i * 10} 44 ${24 + (i % 3) * 11} 74 ${24 + (i % 3) * 11}" class="w thin"/>`).join('')}<rect x="74" y="16" width="14" height="38" rx="5" class="s"/><path d="M88 24h22M88 35h22M88 46h22" class="w"/>`),
  replicas: svg(`<g><ellipse cx="34" cy="20" rx="20" ry="7" class="s"/><path d="M14 20v28c0 4 9 7 20 7s20-3 20-7V20" class="s"/><ellipse cx="34" cy="20" rx="20" ry="7" class="s"/></g>
    <g class="en-lv en-lv2"><path d="M56 30h14" class="w dash"/><ellipse cx="86" cy="16" rx="13" ry="5" class="f"/><path d="M73 16v14c0 3 6 5 13 5s13-2 13-5V16" class="f"/><ellipse cx="86" cy="16" rx="13" ry="5" class="f"/></g>
    <g class="en-lv en-lv3"><path d="M56 46h14" class="w dash"/><ellipse cx="86" cy="44" rx="13" ry="5" class="f"/><path d="M73 44v14c0 3 6 5 13 5s13-2 13-5V44" class="f"/><ellipse cx="86" cy="44" rx="13" ry="5" class="f"/></g>`),
  tenants: svg([0, 1, 2].map((i) => `<rect x="${8 + i * 37}" y="12" width="30" height="46" rx="5" class="${['f', 's', 'p'][i]}"/><rect x="${17 + i * 37}" y="34" width="12" height="10" rx="2" class="k"/><path d="M${19 + i * 37} 34v-4a4 4 0 0 1 8 0v4" class="w thin"/><text x="${23 + i * 37}" y="26" text-anchor="middle" class="tx sm">${'ABC'[i]}</text>`).join('')),
  cap: svg(`<path d="M10 58V12M10 58h100" class="w"/><path d="M10 50c20 0 26-22 46-22h54" class="w t2"/><path d="M10 24h100" class="w dash"/><text x="108" y="18" text-anchor="end" class="tx sm">cap</text>`),
  pulse: svg(`<rect x="6" y="10" width="108" height="50" rx="6" class="k"/><path d="M12 36h20l6-16 10 30 8-22 6 8h46" class="beat"/><rect x="10" y="14" width="100" height="42" class="en-wipe"/>`),
  logs: svg(`<rect x="6" y="10" width="70" height="50" rx="6" class="f"/><path d="M14 22h40M14 32h52M14 42h30M14 52h44" class="w thin"/><circle cx="62" cy="42" r="3" class="badf"/>
    <path d="M98 20c-8 0-12 6-12 14v8l-4 6h32l-4-6v-8c0-8-4-14-12-14z" class="s"/><path d="M93 52a5 5 0 0 0 10 0" class="w"/>`),
  gauge: svg(`<path d="M18 56a42 42 0 0 1 84 0" class="w fat p2"/><path d="M18 56a42 42 0 0 1 60-38" class="w fat s2"/><path d="M60 56L82 26" class="w en-needle"/><circle cx="60" cy="56" r="5" class="k"/>`),
}

const CARDS = [
  { k: 'users', h: 'Your users', p: 'Phones and browsers, anywhere.', logos: '', tiles: tile(ART.users, 'Every visit starts here and takes the path to the right.', 'wide') },
  { k: 'front', h: 'Frontend', p: 'A static app on a CDN, close to every user.',
    logos: logo('react', 'React') + logo('typescript', 'TypeScript') + logo('vite', 'Vite') + logo('tailwindcss', 'Tailwind') + logo('awsamplify', 'AWS Amplify'),
    tiles: tile(ART.typed, 'Typed code on every screen.') + tile(ART.fast, 'Fast on a phone, code split by page.') + tile(ART.keys, 'Works with a keyboard and a screen reader.') + tile(ART.states, 'Empty, loading and error states designed.') + tile(ART.browsers, 'Tested in real browsers before it ships.', 'wide') },
  { k: 'api', h: 'API', p: 'Stateless servers behind a load balancer.',
    logos: logo('nginx', 'nginx') + logo('fastapi', 'FastAPI') + logo('python', 'Python') + logo('docker', 'Docker') + logo('amazonec2', 'AWS EC2'),
    tiles: tile(ART.copies, 'Stateless, so it scales by adding copies.', 'wide') + tile(ART.breaker, 'Rate limits, retries and circuit breakers on every outside service.') + tile(ART.offload, 'Slow work leaves the request and goes to the queue.') },
  { k: 'work', h: 'Queue and workers', p: 'When the line gets longer, more workers start.',
    logos: logo('redis', 'Redis') + logo('celery', 'Celery') + logo('docker', 'Docker'),
    tiles: tile(ART.queue, 'Jobs wait in line, none get lost.', 'wide') + `<figure class="en-tile wide en-workers"><div class="en-art" aria-hidden="true">${'<i></i>'.repeat(8)}</div><figcaption><b class="en-n">8</b> <span class="en-u">workers running</span> in this drawing, added as the queue grows.</figcaption></figure>` },
  { k: 'data', h: 'Data', p: 'One source of truth, built for many readers.',
    logos: logo('postgresql', 'PostgreSQL') + logo('amazonrds', 'AWS RDS'),
    tiles: tile(ART.pool, 'Connections are pooled.') + tile(ART.replicas, 'Read replicas and partitioned tables.') + tile(ART.tenants, "Each customer's data kept apart.") + tile(ART.cap, 'Spend caps on paid APIs.') },
  { k: 'watch', h: 'Watch', p: 'We know before your users do.', logos: '',
    tiles: tile(ART.pulse, 'Health and readiness checks gate every deploy.', 'wide') + tile(ART.logs, 'Logs and alerts from the first deploy.') + tile(ART.gauge, 'Load measured before launch, written up, fixed where it breaks.') },
]

const LEVELS = ['Launch day', 'Growing', 'Busy']
const arrow = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`

export function mountEngine(el, { ScrollTrigger, motion }) {
  if (!el) return
  el.innerHTML = `<div class="sv-head">
      <h2 id="tm-engine-h" class="sv-h2" data-rise>Built to grow past day one.</h2>
      <p class="sv-lede" data-rise style="--i:1">We size for the traffic you have and design for the traffic you plan. This is the stack behind Helm, tier by tier, with the habits we keep on each.</p>
    </div>
    <div class="en-bar">
      <p id="en-load-l">Change the load and the drawings follow.</p>
      <div class="en-load" role="group" aria-labelledby="en-load-l">${LEVELS.map((t) => `<button type="button" aria-pressed="false">${t}</button>`).join('')}</div>
      <div class="en-nav"><button type="button" aria-label="Previous tier">${arrow('M14.5 5.5 8 12l6.5 6.5')}</button><button type="button" aria-label="Next tier">${arrow('M9.5 5.5 16 12l-6.5 6.5')}</button></div>
    </div>
    <div class="en-view" tabindex="0" role="region" aria-label="Architecture, tier by tier. Scroll sideways.">
      <ol class="en-track" role="list">${CARDS.map((c) => `<li class="sv-card en-card en-${c.k}">
        <header><h3 class="sv-h3">${c.h}</h3><p>${c.p}</p></header>
        ${c.logos ? `<ul class="en-logos" role="list">${c.logos}</ul>` : ''}
        <div class="en-tiles">${c.tiles}</div></li>`).join('')}
      </ol>
    </div>`

  const n = el.querySelector('.en-n'), u = el.querySelector('.en-u'), workers = [...el.querySelectorAll('.en-workers i')]
  const levels = [...el.querySelectorAll('.en-load button')]
  // lv is 1 (launch day), 2 (growing), 3 (busy)
  const setLoad = (lv) => {
    const count = [1, 4, 8][lv - 1]
    el.dataset.lv = lv
    levels.forEach((b, i) => b.setAttribute('aria-pressed', String(i === lv - 1)))
    workers.forEach((w, i) => w.classList.toggle('on', i < count))
    n.textContent = count
    u.textContent = count === 1 ? 'worker running' : 'workers running'
  }
  let touched = false
  levels.forEach((b, i) => b.addEventListener('click', () => { touched = true; setLoad(i + 1) }))

  const view = el.querySelector('.en-view'), [prev, next] = el.querySelectorAll('.en-nav button')
  const step = (dir) => view.scrollBy({ left: dir * (el.querySelector('.en-api').offsetWidth + 40), behavior: motion ? 'smooth' : 'auto' })
  const ends = () => { prev.disabled = view.scrollLeft < 4; next.disabled = view.scrollLeft > view.scrollWidth - view.clientWidth - 4 }
  prev.addEventListener('click', () => step(-1))
  next.addEventListener('click', () => step(1))
  view.addEventListener('scroll', ends, { passive: true })
  ends()

  setLoad(3)
  if (!motion) return
  // Load grows as the panel passes, until the visitor picks a level. Reverted by main.js's matchMedia before a re-mount.
  ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 85%', onUpdate: (s) => { if (!touched) setLoad(s.progress < 0.3 ? 1 : s.progress < 0.7 ? 2 : 3) } })
  if (!touched) setLoad(1)
}
