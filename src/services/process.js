const STAGES = [
  ['The call', 'You tell us what you want to build and who it is for. We ask questions until the goal is clear to both of us.'],
  ['A written scope', 'What gets built, what is left out and what it costs, written down and agreed before any work starts.'],
  ['Product design and UX/UI', 'We design the flows and every screen. You sign off the design before any code is written.'],
  ['Frontend and backend build', 'Frontend and backend are built together, then tested on real phones and real browsers.'],
  ['Hosting and deployment', 'We set up the hosting, deploy the product and put it live on your domain.'],
  ['Handover and support', 'You get the code and the keys. We stay on support until you run it yourself.'],
]

const rows = (cls, items) => items.map((t) => `<span class="${cls}">${t}</span>`).join('')

// One mock window holding every stage as a layer; build() decides which layers show.
const shot = () => `<div class="pr-shot sv-media sv-sky" aria-hidden="true"><div class="pr-scale">
  <div class="pr-win">
    <div class="pr-bar"><i></i><i></i><i></i><div class="pr-addr"><span class="pr-url">yourproduct.com</span></div><span class="pr-live">Live</span></div>
    <div class="pr-body">
      <div class="pr-l pr-call"><span class="pr-who">You</span><span class="pr-wave">${[1.4, 3, 4.6, 2.4, 3.8, 1.8].map((h) => `<i style="height:${h}em"></i>`).join('')}</span><span class="pr-who us">Tarkova</span></div>
      <div class="pr-l pr-doc"><b>Scope</b>${rows('pr-tick', ['What gets built', 'What is left out', 'What it costs'])}</div>
      <div class="pr-l pr-wire"><i class="a"></i><i class="b"></i><i></i><i></i></div>
      <div class="pr-l pr-ui">
        <div class="pr-side"><i></i><i></i><i></i><i></i></div>
        <div class="pr-top"><b>Dashboard</b><span>New</span></div>
        <div class="pr-chart">${[40, 62, 48, 80, 66, 94].map((h) => `<i style="height:${h}%"></i>`).join('')}</div>
        <div class="pr-list">${['New order', 'Payment received', 'Invoice sent', 'Support reply'].map((t) => `<div><i class="pr-ph"></i><span class="pr-real pr-tick">${t}</span></div>`).join('')}</div>
      </div>
    </div>
  </div>
  <div class="pr-keys"><b>Handed over to you</b>${rows('pr-tick', ['Code', 'Hosting', 'Domain'])}</div>
</div></div>`

// Stage i plays in the first half of second i and holds for the rest, so time i + 0.95 is "stage i, finished".
function build(gsap, root) {
  const q = (s) => root.querySelectorAll(s)
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.4, ease: 'power2.out' } })
  const show = (s, at, from = {}, to = {}) => tl.fromTo(q(s), { opacity: 0, ...from }, { opacity: 1, yPercent: 0, scale: 1, scaleY: 1, ...to }, at)
  const hide = (s, at) => tl.to(q(s), { opacity: 0, duration: 0.25 }, at)
  hide('.pr-call', 1)
  show('.pr-doc', 1.1, { yPercent: 8 })
  show('.pr-doc > *', 1.2, { yPercent: 40 }, { stagger: 0.07 })
  hide('.pr-doc', 2)
  show('.pr-wire', 2, {}, { duration: 0.01 })
  show('.pr-wire i', 2.05, { scale: 0.9 }, { stagger: 0.06, duration: 0.3 })
  show('.pr-ui', 2.5)
  hide('.pr-wire', 2.9)
  hide('.pr-ph', 3)
  show('.pr-chart i', 3, { scaleY: 0 }, { stagger: 0.05 })
  show('.pr-real', 3.1, { yPercent: 30 }, { stagger: 0.06 })
  show('.pr-url', 4.05, { yPercent: 60 })
  show('.pr-live', 4.3, { scale: 0.6 }, { ease: 'back.out(2)' })
  show('.pr-keys', 5.05, { yPercent: 30 })
  show('.pr-keys > *', 5.2, { yPercent: 40 }, { stagger: 0.07 })
  return tl.set({}, {}, 6)
}

export function mountProcess(el, { gsap, ScrollTrigger, motion }) {
  const scene = motion && matchMedia('(min-width: 861px)').matches && innerHeight >= 640
  el.classList.toggle('pr-scene', scene)
  const name = (t, i) => (scene ? `<button type="button" data-i="${i}">${t}</button>` : t)
  el.innerHTML = `<div class="sv-head">
    <h2 id="sv-process-h" class="sv-h2" data-rise>One team from first call to handover</h2>
    <p class="sv-lede" data-rise style="--i:1">One project manager and one team stay with your build from the first conversation until you run the product yourself.</p>
  </div>
  <div class="pr-stage${scene ? ' sv-sky' : ''}">
    <ol class="pr-steps" role="list">${STAGES.map(([t, d], i) => `<li${scene ? '' : ` data-rise style="--i:${i % 2}"`}>${scene ? '' : shot()}<div class="pr-txt"><h3 class="pr-name">${name(t, i)}</h3><p>${d}</p></div></li>`).join('')}</ol>
    ${scene ? `<div class="pr-rail" aria-hidden="true"><i></i></div>${shot()}` : ''}
  </div>`

  const items = [...el.querySelectorAll('.pr-steps li')]
  if (!scene) {
    items.forEach((li, i) => {
      const tl = build(gsap, li)
      if (!motion) return tl.time(i + 0.95)
      tl.time(i)
      ScrollTrigger.create({ trigger: li, start: 'top 70%', once: true, onEnter: () => tl.tweenFromTo(i, i + 0.95) })
    })
    return
  }

  // Scene: the whole band pins; the sky holds the six stages across its top, the words for the current one, and the window.
  const fill = el.querySelector('.pr-rail i')
  let at = -1
  const setAt = (n) => {
    if (n === at) return
    at = n
    items.forEach((li, i) => {
      li.classList.toggle('is-on', i === at)
      li.querySelector('button').toggleAttribute('aria-current', i === at)
    })
  }
  setAt(0)
  const st = ScrollTrigger.create({ trigger: el, pin: true, anticipatePin: 1, start: 'top top', end: '+=1800', scrub: true, animation: build(gsap, el), onUpdate: (s) => { fill.style.transform = `scaleX(${s.progress.toFixed(3)})`; setAt(Math.min(5, Math.floor(s.progress * 6 + 0.001))) } })
  el.querySelector('.pr-steps').addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (b) scrollTo({ top: st.start + ((+b.dataset.i + 0.6) / 6) * (st.end - st.start), behavior: 'smooth' })
  })
}
