import './theme.css'
import './order.css'
import './showcase.css'
import './process.css'
import './engine.css'
import './gtm.css'
import '../site/footer.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { mountMascots } from './mascot.js'
import { mountOrder } from './order.js'
import { mountShowcase } from './showcase.js'
import { mountProcess } from './process.js'
import { mountEngine } from './engine.js'
import { mountGtm } from './gtm.js'
import wordmarkSvg from '../tarkova-wordmark.svg?raw'
import { footerHTML, WORDMARK_PROPS } from '../site/footer.js'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const root = document.documentElement
const motion = root.classList.contains('tm-motion')
const ctx = { gsap, ScrollTrigger, motion }
let paused = false

// Section modules render synchronously, then add their own triggers. Called in page order so pins stack correctly.
const sections = (desk) => {
  mountOrder($('[data-order]'), ctx)
  mountProcess($('[data-process]'), ctx)
  mountEngine($('[data-engine]'), ctx)
  mountGtm($('[data-gtm]'), ctx)
  if (motion) count()
  mountShowcase($('[data-showcase="helm"]'), 'helm', ctx)
  mountShowcase($('[data-showcase="lobby"]'), 'lobby', ctx)
  dissolves()
}

rings()
mountMascots()

if (motion) {
  // One layer of easing only: Lenis smooths the wheel, scrubbed scenes follow it exactly.
  const lenis = new Lenis({ lerp: 0.14, wheelMultiplier: 1, touchMultiplier: 1.4 })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  anchors(lenis)
  gsap.matchMedia().add({ desk: '(min-width: 861px)', mob: '(max-width: 860px)' }, (c) => {
    hero(c.conditions.desk)
    sections(c.conditions.desk)
    rise()
  })
  eyeFollow()
  new IntersectionObserver(([e]) => $('.sv-rings').classList.toggle('off', !e.isIntersecting)).observe($('.sv-hero'))
  Promise.all([new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true }))), document.fonts.ready]).then(() => { rings(); ScrollTrigger.refresh() })
} else {
  sections()
}
wordmark()
pauseButton()
// The closing form writes the visitor's idea into their own mail app; nothing is posted from the page.
$('.sv-write-form').addEventListener('submit', (e) => { e.preventDefault(); location.href = `mailto:mohit.r@tarkova.com?subject=${encodeURIComponent('A build for Tarkova')}&body=${encodeURIComponent($('#sv-idea').value)}` })

// Hero: rings of our own words, painted once onto three canvases that turn as whole layers (cheap to animate).
function rings() {
  const box = $('.sv-rings'), layers = $$('canvas', box), words = 'TARKOVA MARKET \u00b7 WEBSITES \u00b7 SAAS PLATFORMS \u00b7 AI AGENTS \u00b7 APPS \u00b7 LAUNCH \u00b7 '
  const px = Math.round(box.clientWidth * Math.min(devicePixelRatio || 1, 1.5)), k = px / 1000
  const ctxs = layers.map((cv) => { cv.width = cv.height = px; const g = cv.getContext('2d'); g.translate(px / 2, px / 2); g.fillStyle = '#fff'; g.textAlign = 'center'; return g })
  for (let i = 0, r = 96; r < 500; i++, r += 30 + i * 5) {
    const g = ctxs[i % 3], fs = (11 + i * 2.1) * k, step = (fs * 0.66) / (r * k), n = Math.floor(6.283 / step / words.length) * words.length || words.length
    g.font = `600 ${fs}px Inter, sans-serif`; g.globalAlpha = 0.95 - i * 0.05
    for (let c = 0; c < n; c++) { g.save(); g.rotate((c / n) * 6.283); g.fillText(words[c % words.length], 0, -r * k); g.restore() }
  }
}

// Scroll dives through the rings; a white disc grows from their centre onto the next section.
function hero(desk) {
  const box = $('.sv-rings')
  root.classList.toggle('sv-dive', !!desk)
  if (!desk) return gsap.to(box, { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.sv-hero', start: 'top top', end: 'bottom top', scrub: true } })
  const pin = $('.sv-hero-pin'), iris = $('.sv-iris')
  const aim = () => { gsap.set([box, iris], { clearProps: 'transform' }); const r = box.getBoundingClientRect(), p = pin.getBoundingClientRect(); iris.style.left = `${r.left + r.width / 2 - p.left}px`; iris.style.top = `${r.top + r.height / 2 - p.top}px` }
  aim()
  gsap.timeline({ scrollTrigger: { trigger: pin, pin: true, anticipatePin: 1, start: 'top top', end: '+=110%', scrub: true, invalidateOnRefresh: true, onRefreshInit: aim }, defaults: { ease: 'none' } })
    .to('.sv-hero-copy', { xPercent: -30, opacity: 0, duration: 0.35 }, 0)
    .to(box, { scale: 2.6, duration: 1, ease: 'power2.in' }, 0)
    .to('.sv-hero-mo', { scale: 0.2, opacity: 0, duration: 0.5 }, 0.1)
    .fromTo(iris, { scale: 0 }, { scale: () => (Math.hypot(innerWidth, innerHeight) / 100) * 1.3, duration: 0.5, ease: 'power2.in' }, 0.38)
    // The next section already sits behind the hero, so once the disc covers the screen the hero just fades off it: no blank screen to scroll through.
    .to(pin, { autoAlpha: 0, duration: 0.12 }, 0.88)
}

// Footer: the Tarkova particle wordmark from the main site, loaded when it nears the screen. Still SVG when motion is off or paused.
function wordmark() {
  $('[data-foot]').innerHTML = `${footerHTML()}<div class="foot-wordmark" aria-hidden="true"></div>`
  const el = $('.foot-wordmark')
  el.innerHTML = wordmarkSvg
  if (!motion) return
  let root = null, node = null
  // Its script is heavy to start, so it loads while the page is idle, long before anyone scrolls down to it.
  const load = () => Promise.all([import('react'), import('react-dom/client'), import('@designcodeio/threeui').then((m) => m.TextAnimationCollection), import('@designcodeio/threeui/style.css')]).then(([{ createElement }, { createRoot }, T]) => {
    el.textContent = ''
    node = createElement(T, WORDMARK_PROPS)
    root = createRoot(el)
    root.render(paused ? null : node)
  })
  addEventListener('load', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(load), 2500), { once: true })
  if (document.readyState === 'complete') setTimeout(load, 2500)
  wordmark.sync = () => root && root.render(paused ? null : node)
}

// Proof: the number runs up as the section arrives.
function count() {
  const num = $('.sv-num [data-count]'), to = +num.dataset.count
  let last = -1
  const set = (st) => { const n = Math.round(st.progress * to); if (n !== last) num.textContent = String((last = n)).padStart(2, '0') }
  ScrollTrigger.create({ trigger: '.sv-proof', start: 'top 80%', end: 'top 12%', onUpdate: set, onRefresh: set })
  return () => { num.textContent = to }
}

// The dark band's edges: a field of small tiles and stack words that fills in as you scroll through it.
function dissolves() {
  const words = 'RUST PYTHON TYPESCRIPT REACT NEXT.JS FASTAPI POSTGRES DOCKER AWS SWIFT MCP '
  $$('.sv-dissolve').forEach((cv) => {
    const dir = +cv.dataset.dir, g = cv.getContext('2d'), S = 12
    let cols = 0, rows = 0, noise = []
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(cv.clientWidth / S); rows = Math.ceil(cv.clientHeight / S)
      let seed = 7
      noise = Array.from({ length: cols * rows }, () => ((seed = (seed * 16807) % 2147483647) / 2147483647))
    }
    const draw = (p) => {
      g.clearRect(0, 0, cv.clientWidth, cv.clientHeight)
      g.font = `600 9px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
      for (let r = 0; r < rows; r++) {
        const depth = dir > 0 ? r / rows : 1 - r / rows
        for (let c = 0; c < cols; c++) {
          const n = noise[r * cols + c], v = depth * 0.75 + n * 0.5 + (p - 1) * 0.9 + 0.35, dark = v > 0.72, edge = Math.abs(v - 0.72) < 0.16
          if (dark) { g.fillStyle = '#0d0d0d'; g.fillRect(c * S, r * S, S + 0.5, S + 0.5) }
          if (edge && n * 97 % 1 < 0.3) { g.fillStyle = dark ? '#fff' : '#0d0d0d'; g.fillText(words[(c + r * 5) % words.length], c * S + S / 2, r * S + S / 2 + 0.5) }
        }
      }
    }
    size(); draw(1)
    if (!motion) return
    let last = -1
    const step = (st) => { const q = Math.round((dir > 0 ? st.progress : 1 - st.progress) * 40) / 40; if (q !== last) draw((last = q)) }
    ScrollTrigger.create({ trigger: cv, start: 'top bottom', end: 'bottom 30%', onUpdate: step, onRefresh: (st) => { size(); last = -1; step(st) } })
  })
}

// Parts rise once as they enter. Modules mark their own parts with data-rise.
function rise() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  $$('[data-rise]:not(.in)').forEach((el) => io.observe(el))
  return () => io.disconnect()
}

function eyeFollow() {
  let mx = 0, my = 0, raf = 0
  const look = () => {
    raf = 0
    const els = $$('.mo-eyes'), rects = els.map((e) => e.getBoundingClientRect())
    els.forEach((e, i) => {
      const r = rects[i]
      if (r.bottom < 0 || r.top > innerHeight) return
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300) * 5
      e.style.setProperty('--ex', `${((dx / d) * k).toFixed(2)}px`)
      e.style.setProperty('--ey', `${((dy / d) * k).toFixed(2)}px`)
    })
  }
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf && !paused) raf = requestAnimationFrame(look) }, { passive: true })
}

function pauseButton() {
  const btn = $('.sv-pause')
  let held = []
  btn.addEventListener('click', () => {
    paused = !paused
    root.classList.toggle('tm-paused', paused)
    btn.setAttribute('aria-pressed', String(paused))
    $('.sv-pause-txt', btn).textContent = paused ? 'Play motion' : 'Pause motion'
    // Ambient loops are the infinite ones; scrubbed tweens are finite and stay tied to scroll.
    if (paused) { held = gsap.globalTimeline.getChildren(true, true, false).filter((t) => t.repeat() === -1 && !t.paused()); held.forEach((t) => t.pause()) }
    else { held.forEach((t) => t.resume()); held = [] }
    wordmark.sync?.()
  })
}

function anchors(lenis) {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
    const target = a.hash.length > 1 && document.getElementById(a.hash.slice(1))
    if (!target) return
    e.preventDefault()
    lenis.scrollTo(target, { offset: -16 })
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    history.replaceState(null, '', a.hash)
  })
}
