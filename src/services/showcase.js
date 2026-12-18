// Product showcase: a dark app window floating on a sky with flat hills, with tabs and a floating example card.

const SHOWS = {
  helm: {
    name: 'Helm', host: 'helm.ideaboxai.com', url: 'https://helm.ideaboxai.com/', ratio: '1440 / 900',
    screens: [
      { tab: 'Signal feed', src: '/services/sdr-1.webp', w: 1440, h: 900, alt: 'Helm signal feed: a funding signal for Northwind Logistics with a 94 ICP fit score and two verified contacts, sample data', cap: 'Watches for funding, hiring, expansion and new executives, scores each company against your ideal customer, and shows a verified contact and why it matters now.' },
      { tab: 'Leads', src: '/services/sdr-2.webp', w: 1440, h: 900, alt: 'Helm leads: saved contacts as cards, each with a verified email, an ICP fit score and the signal that found them, sample data', cap: 'Saved contacts with verified emails, ICP fit and the signal that found them, as cards or a sheet, ready to export.' },
      { tab: 'Ideal customer', src: '/services/sdr-3.webp', w: 1440, h: 900, alt: 'Helm ideal customer profile editor on its target industries section, section 1 of 12, sample data', cap: 'Define who you sell to across 12 sections. Helm only hunts inside that profile.' },
      { tab: 'Deals', src: '/services/sdr-4.webp', w: 1440, h: 900, alt: 'Helm deals board with four stages, a total per stage and a health dot on each deal card, sample data', cap: 'A built-in CRM board with stage totals, a health dot on every deal and more than one pipeline.' },
      { tab: 'Copilot', src: '/services/sdr-5.webp', w: 1440, h: 900, alt: 'Helm copilot answering who to call this week with a ranked table of five accounts and a drafted email, sample data', cap: 'Ask in plain words and get a ranked table. It drafts the email and adds the deal.' },
    ],
  },
  lobby: {
    name: 'LobbyOS', host: 'lobby.ideaboxai.com', url: 'https://lobby.ideaboxai.com/', ratio: '1440 / 900',
    screens: [
      { tab: 'Conversations', src: '/services/lobby-app-1.webp', w: 1440, h: 900, alt: 'LobbyOS conversations: a room 106 transcript between a guest and the June concierge, with the orders and requests it created listed beside it, sample hotel', cap: 'Every guest chat with the concierge, room by room, next to the orders and requests it sent to your team.' },
      { tab: 'Reservations', src: '/services/lobby-app-2.webp', w: 1440, h: 900, alt: 'LobbyOS reservations calendar: rooms grouped by type down the side, dates across the top and each guest stay as a bar, sample hotel', cap: 'A room-by-night calendar for bookings, check-in, check-out and blocked rooms.' },
      { tab: 'Kitchen', src: '/services/lobby-app-3.webp', w: 1440, h: 900, alt: 'LobbyOS kitchen display: in-room dining orders in New, In progress and Done columns, each with its room, items and time left, sample hotel', cap: 'Orders the concierge takes land on the kitchen screen with the room, the items and a countdown to the promised time.' },
      { tab: 'Housekeeping', src: '/services/lobby-app-4.webp', w: 1440, h: 900, alt: 'LobbyOS housekeeping board: guest requests for towels, pillows, cleaning and laundry moving from New to Done, sample hotel', cap: 'Requests go to the team that handles them, and staff move each one from new to done.' },
      { tab: 'Room cleaning', src: '/services/lobby-app-5.webp', w: 1440, h: 900, alt: 'LobbyOS room cleaning: every room by floor with its cleaning state and whether a guest is in, sample hotel', cap: 'Each room\'s cleaning state by floor, with a flag where a guest has asked for something.' },
      { tab: 'Dashboard', src: '/services/lobby-app-6.webp', w: 1440, h: 900, alt: 'LobbyOS dashboard: occupancy for the next 14 nights as a bar chart, open requests, and how many conversations the concierge handled alone, sample hotel', cap: 'Occupancy ahead, open requests and how many guest conversations the concierge settled on its own.' },
      { tab: 'Voice settings', src: '/services/lobby-app-7.webp', w: 1440, h: 900, alt: 'LobbyOS assistant settings: the concierge name, tone and greeting, and a row of voices to preview and pick, sample hotel', cap: 'Name the concierge, set its tone and greeting, and pick the voice guests hear.' },
    ],
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const helmCard = `
  <div class="sc-float" role="group" aria-label="Example: a question to the Helm copilot, sample data">
    <p class="sc-float-h"><b>Helm copilot</b><span class="sc-tag">Sample data</span></p>
    <p class="sc-ask">Who should I call this week?</p>
    <ol class="sc-rank" role="list">
      <li><b>Northwind Logistics</b><small>Raised Series C</small><i>94</i></li>
      <li><b>Meridian Fintech</b><small>Closed Series B</small><i>90</i></li>
      <li><b>Brightline Health</b><small>Hiring data engineers</small><i>86</i></li>
    </ol>
    <button type="button" class="sc-go">Draft the email</button>
    <svg class="sc-cursor" viewBox="0 0 24 28" aria-hidden="true"><path d="M2 2 L2 23 L8 17.5 L12 26 L16 24.2 L12 16 L20 16 Z"/></svg>
  </div>`

const lobbyCard = `
  <div class="sc-float sc-float-voice" role="group" aria-label="Example: a guest talks to the LobbyOS voice concierge">
    <p class="sc-float-h"><b>Voice concierge</b><span class="sc-tag">Example call</span></p>
    <p class="sc-ask"><small>Guest, room 204</small>Can I get late checkout?</p>
    <div class="sc-wave" aria-hidden="true">${'<i></i>'.repeat(18)}</div>
    <p class="sc-reply"><small>Concierge</small>Checkout can move to 1 pm. I have sent it to the front desk to confirm.</p>
  </div>`

// Three flat hills. Stretched to the stage width, so one drawing serves every size.
const hills = `<svg class="sc-hills" viewBox="0 0 1040 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <g class="sc-far"><circle class="sun" cx="800" cy="96" r="54"/><path class="h1" d="M0 150C180 60 330 70 520 140S860 190 1040 90V300H0Z"/></g>
  <path class="h2" d="M0 210C220 120 420 230 640 180S900 110 1040 170V300H0Z"/>
  <path class="h3" d="M0 262C260 215 520 285 780 245S960 225 1040 240V300H0Z"/>
</svg>`

export function mountShowcase(el, kind, { gsap, motion } = {}) {
  const d = SHOWS[kind]
  if (!el || !d) return
  const id = `sc-${kind}`
  motion = !!motion && !!gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  el.innerHTML = `
  <div class="sc sc--${kind}${motion ? '' : ' is-still'}">
    <div class="sc-stage">
      ${hills}
      <div class="sc-win">
        <a class="sc-bar" href="${d.url}" target="_blank" rel="noopener" aria-label="Open ${d.name} at ${d.host} (opens in a new tab)">
          <i></i><i></i><i></i><span>${d.host}</span><span class="sc-open" aria-hidden="true">Open ↗</span>
        </a>
        <div class="sc-screen" style="aspect-ratio:${d.ratio}">
          ${d.screens.map((s, i) => `<div class="sc-panel${i ? '' : ' is-on'}" id="${id}-p${i}" role="tabpanel" aria-labelledby="${id}-t${i}" tabindex="0"><img src="${s.src}" width="${s.w}" height="${s.h}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}
        </div>
      </div>
      ${kind === 'helm' ? helmCard : lobbyCard}
    </div>
    <div class="sc-tabs" role="tablist" aria-label="${d.name} screens">
      ${d.screens.map((s, i) => `<button type="button" class="sc-tab" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${s.tab}</button>`).join('')}
    </div>
    <p class="sc-cap"><b>${d.screens[0].tab}.</b> <span>${d.screens[0].cap}</span></p>
  </div>`

  const root = el.firstElementChild
  const tabs = [...root.querySelectorAll('.sc-tab')]
  const panels = [...root.querySelectorAll('.sc-panel')]
  const cap = root.querySelector('.sc-cap')
  let touched = false

  const select = (i, focus) => {
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1 })
    panels.forEach((p, j) => p.classList.toggle('is-on', i === j))
    cap.firstElementChild.textContent = `${d.screens[i].tab}.`
    cap.lastElementChild.textContent = d.screens[i].cap
    if (focus) { tabs[i].focus(); tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }) }
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => { touched = true; select(i) }))
  root.querySelector('.sc-tabs').addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement)
    if (i < 0) return
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
    if (n === undefined) return
    e.preventDefault(); touched = true
    select((n + tabs.length) % tabs.length, true)
  })

  const go = root.querySelector('.sc-go')
  if (go) {
    go.addEventListener('click', () => { touched = true; select(tabs.length - 1) })
    // the cursor clicks near the end of each loop; the first click opens the copilot screen unless the visitor already chose a tab
    root.querySelector('.sc-cursor').addEventListener('animationiteration', () => { if (!touched) { touched = true; select(tabs.length - 1) } })
  }

  if (!motion) return
  // loops (cursor, sound wave) run only while the showcase is on screen
  new IntersectionObserver(([en]) => root.classList.toggle('is-live', en.isIntersecting)).observe(root)

  // main.js calls this again inside its matchMedia when the width crosses 860px, which reverts these tweens first
  const stage = root.querySelector('.sc-stage'), win = root.querySelector('.sc-win'), card = root.querySelector('.sc-float')
  const desk = window.matchMedia('(min-width: 861px)').matches
  gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top 92%', end: desk ? 'top 22%' : 'top 40%', scrub: true }, defaults: { ease: 'none' } })
    .fromTo(win, { y: desk ? 70 : 30, scale: desk ? 0.94 : 1 }, { y: 0, scale: 1, duration: 1 }, 0)
    .fromTo(root.querySelector('.sc-far'), { y: 40 }, { y: 0, duration: 1 }, 0)
    .fromTo(card, { y: 50, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35 }, 0.65)
}
