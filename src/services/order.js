import { mascot } from './mascot.js'
const BUILDS = [
  ['site', 'Website', 'Pages that say what you do and bring people to a call.', '<rect x="4" y="8" width="40" height="32" rx="6" fill="#000"/><rect x="9" y="19" width="18" height="4" rx="2" fill="#fff"/><rect x="9" y="26" width="12" height="4" rx="2" fill="#8a8a8a"/><rect x="31" y="19" width="8" height="14" rx="3" fill="#0080ff"/><circle cx="10" cy="13" r="1.6" fill="#fff"/><circle cx="15" cy="13" r="1.6" fill="#fff"/>'],
  ['saas', 'SaaS platform', 'Accounts, a dashboard and an admin side for your own product.', '<rect x="4" y="8" width="40" height="32" rx="6" fill="#000"/><rect x="9" y="13" width="8" height="22" rx="3" fill="#4d4d4d"/><rect x="21" y="26" width="4" height="9" rx="2" fill="#fff"/><rect x="28" y="20" width="4" height="15" rx="2" fill="#fff"/><rect x="35" y="14" width="4" height="21" rx="2" fill="#0080ff"/>'],
  ['agent', 'AI agent', 'A helper that reads, answers or does a task inside your tools.', '<path d="M4 14a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H16l-7 6v-6.2A6 6 0 0 1 4 22z" fill="#000"/><rect x="10" y="14" width="14" height="3" rx="1.5" fill="#fff"/><rect x="10" y="20" width="9" height="3" rx="1.5" fill="#8a8a8a"/><rect x="24" y="30" width="20" height="11" rx="5.5" fill="#0080ff"/><rect x="29" y="34" width="10" height="3" rx="1.5" fill="#fff"/>'],
  ['app', 'Mobile or desktop app', 'An app people install on a phone, a Mac or a PC.', '<rect x="3" y="12" width="30" height="22" rx="5" fill="#8a8a8a"/><rect x="9" y="36" width="18" height="4" rx="2" fill="#8a8a8a"/><rect x="26" y="6" width="19" height="36" rx="6" fill="#000"/><rect x="30" y="13" width="11" height="9" rx="3" fill="#0080ff"/><rect x="30" y="25" width="11" height="3" rx="1.5" fill="#fff"/><rect x="30" y="31" width="7" height="3" rx="1.5" fill="#fff"/>'],
]
const TEAM = [
  ['pd', 'Product design', 'We work out what the product has to do and draw every screen before any code is written.'],
  ['ux', 'UX and UI', 'Clickable screens in your colours and type, including the empty, loading and error states.'],
  ['fe', 'Frontend', 'Those screens built as real pages that work on phones, tablets and desktops, and by keyboard.'],
  ['be', 'Backend', 'The database, sign in, the API and the admin side, with the code in a repository you own.'],
  ['pm', 'Project management', 'One person you talk to, a written plan, and a note each week on what is done and what is next.'],
  ['host', 'Hosting and deployment', 'Your domain, servers, backups and monitoring set up, so a new version goes live with one push.'],
  ['speed', 'Speed with quality', 'A preview link you can click while we build, with tests and a second pair of eyes on every change.'],
  ['support', 'Support until handover', 'We fix what breaks and answer questions until the code, accounts and notes are in your hands.'],
]
const LAUNCH = [
  ['lp', 'Landing pages'], ['leads', 'Lead lists'], ['seo', 'SEO'], ['content', 'Content'],
  ['social', 'Scheduled social posts'], ['brand', 'Brand and logo'], ['ph', 'Launch on Product Hunt, Reddit and LinkedIn'],
]
// Each team job has a crew member in the live panel; the colour ties the choice on the left to the helper on the right.
const CREW = { pd: ['#0080ff', 'Design'], ux: ['#ff4f8b', 'UX and UI'], fe: ['#12b76a', 'Frontend'], be: ['#ffab1a', 'Backend'], pm: ['#7a5cff', 'Manager'], host: ['#00b8d9', 'Hosting'], speed: ['#ff6b2c', 'Quality'], support: ['#111', 'Support'] }
const CAL = 'https://cal.com/mohit-rohilla-s5pftm/30min'
const TICK = '<svg class="or-tick" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.6 3.6 7.4-8.2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

// Chosen state lives here so it survives the re-mount at the 860px breakpoint.
const state = { build: 'site', on: new Set([...TEAM, ...LAUNCH.slice(0, 2)].map((x) => x[0])) }

const picked = (list) => list.filter((x) => state.on.has(x[0])).map((x) => x[1])

export function mailto() {
  const build = BUILDS.find((b) => b[0] === state.build)[1], team = picked(TEAM), launch = picked(LAUNCH)
  const block = (title, lines) => `${title}:\n${lines.length ? lines.map((l) => `- ${l}`).join('\n') : '- None'}`
  const body = `Hello Tarkova,\n\nI would like to order this.\n\nWhat we are building: ${build}\n\n${block('What the team does', team)}\n\n${block('Launch help', launch)}\n\nAbout the project:\n\n\nBest time for a 30 minute call:\n`
  return `mailto:mohit.r@tarkova.com?subject=${encodeURIComponent(`Order: ${build}`)}&body=${encodeURIComponent(body)}`
}

const opt = (type, cls) => ([id, name, text, art]) => `<li><input class="sv-vh" type="${type}"${type === 'radio' ? ' name="or-build"' : ''} id="or-${id}" value="${id}"${(type === 'radio' ? state.build === id : state.on.has(id)) ? ' checked' : ''}><label class="or-opt ${cls}" for="or-${id}"${CREW[id] ? ` style="--c:${CREW[id][0]}"` : ''}>${art ? `<svg class="or-art" viewBox="0 0 48 48" aria-hidden="true">${art}</svg>` : ''}<span class="or-mark">${TICK}</span><b>${name}</b>${text ? `<span>${text}</span>` : ''}</label></li>`

// Choices on the left; on the right a live panel shows the order: the thing being built, and one crew member per job switched on.
export function mountOrder(el) {
  if (!el) return
  el.innerHTML = `
<div class="sv-head">
  <h2 id="sv-order-h" class="sv-h2" data-rise>Tell us what to build</h2>
  <p class="sv-lede" data-rise style="--i:1">Three choices and your order is written. Nothing here charges you: it ends in an email or a call.</p>
</div>
<form class="or-sheet" data-rise style="--i:2">
  <div class="or-pick">
    <fieldset class="or-set">
      <legend class="sv-h3">What are we building?</legend>
      <ul class="or-builds" role="list">${BUILDS.map(opt('radio', 'or-build')).join('')}</ul>
    </fieldset>
    <fieldset class="or-set">
      <legend class="sv-h3">What should the team do?</legend>
      <p class="or-hint">All eight are on. Switch off what you already have covered.</p>
      <ul class="or-team" role="list">${TEAM.map(opt('checkbox', 'or-job')).join('')}</ul>
    </fieldset>
    <fieldset class="or-set">
      <legend class="sv-h3">Want help with the launch?</legend>
      <p class="or-hint">We stay after the product is live and help you reach your first customers.</p>
      <ul class="or-launch" role="list">${LAUNCH.map(opt('checkbox', 'or-pill')).join('')}</ul>
    </fieldset>
  </div>
  <div class="or-live">
    <div class="or-top"><div class="or-stage" aria-hidden="true"><svg data-art viewBox="0 0 48 48"></svg></div>
    <p class="or-sum" aria-live="polite"><b data-build></b><span data-sum></span></p></div>
    <ul class="or-crew" role="list" aria-hidden="true">${TEAM.map(([id]) => `<li data-crew="${id}" style="--hat:${CREW[id][0]}">${mascot('idle')}<span>${CREW[id][1]}</span></li>`).join('')}</ul>
    <ul class="or-extras" role="list" aria-hidden="true">${LAUNCH.map(([id, name]) => `<li data-extra="${id}">${name.replace(/ on .*/, '')}</li>`).join('')}</ul>
    <div class="or-acts">
      <a class="sv-btn" data-mail href="${mailto()}">Email this order</a>
      <a class="sv-btn light" href="${CAL}" target="_blank" rel="noopener">Book a 30 minute call</a>
    </div>
    <p class="or-next">Next: a 30 minute call, then a written scope and a date from us.</p>
  </div>
</form>`

  const $ = (s) => el.querySelector(s)
  const sync = () => {
    const team = picked(TEAM).length, launch = picked(LAUNCH).length, build = BUILDS.find((b) => b[0] === state.build)
    $('[data-build]').textContent = build[1]
    $('[data-sum]').textContent = `${team} of ${TEAM.length} team jobs, ${launch ? `${launch} of ${LAUNCH.length} launch extras` : 'no launch help'}`
    $('[data-mail]').href = mailto()
    const art = $('[data-art]')
    if (art.dataset.k !== build[0]) { art.dataset.k = build[0]; art.innerHTML = build[3]; art.classList.remove('pop'); void art.getBoundingClientRect(); art.classList.add('pop') }
    el.querySelectorAll('[data-crew]').forEach((li) => li.classList.toggle('off', !state.on.has(li.dataset.crew)))
    el.querySelectorAll('[data-extra]').forEach((li) => li.classList.toggle('off', !state.on.has(li.dataset.extra)))
  }
  sync()
  const form = $('.or-sheet')
  form.addEventListener('submit', (e) => e.preventDefault())
  form.addEventListener('change', (e) => {
    const { type, value, checked } = e.target
    if (type === 'radio') state.build = value
    else state.on[checked ? 'add' : 'delete'](value)
    sync()
  })
}
