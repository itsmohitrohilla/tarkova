const LOGO = { 'Product Hunt': 'producthunt', Reddit: 'reddit', Google: 'google' }
// LinkedIn and Blog have no logo file here, so they stay as plain text chips.
const ch = (name) => `<span class="gt-ch">${LOGO[name] ? `<img src="/services/logos/${LOGO[name]}.svg" alt="" width="18" height="18" />` : ''}${name}</span>`
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const PHASES = [
  {
    tab: 'Before launch',
    title: 'Everything is ready before anyone sees it',
    tasks: [
      ['Brand and logo', 'A logo, colours and a voice that fit the product.'],
      ['Landing pages', 'Pages that explain the product and collect sign-ups.'],
      ['SEO', 'Pages built to be found in search from the first day.', 'Google'],
      ['Lead lists', 'The people and companies most likely to buy, in one list.'],
      ['Content', 'Launch posts and articles written and scheduled ahead.'],
    ],
    week: { Mon: [['LinkedIn', 'Teaser post']], Wed: [['Reddit', 'Feedback thread']], Thu: [['Blog', 'First article']], Fri: [['LinkedIn', 'Launch date post']] },
  },
  {
    tab: 'Launch day',
    title: 'One day, every channel, in order',
    tasks: [
      ['Product Hunt launch', 'Listing, images, tagline and first comment prepared, then posted and answered through the day.', 'Product Hunt'],
      ['Reddit', 'Posts written for the communities where your buyers already talk.', 'Reddit'],
      ['LinkedIn', 'Founder and company posts, scheduled to go out with the launch.', 'LinkedIn'],
      ['Lead lists', 'The people on the lead list hear about the launch the same day.'],
    ],
    week: { Mon: [['LinkedIn', 'Countdown post']], Tue: [['Product Hunt', 'Launch goes live'], ['Reddit', 'Launch post'], ['LinkedIn', 'Founder post']], Wed: [['LinkedIn', 'Thank you post']], Thu: [['Reddit', 'Answers and follow up']] },
  },
  {
    tab: 'After launch',
    title: 'We stay until customers use it',
    tasks: [
      ['Scheduled social posts', 'Posts planned and queued so the product keeps showing up.'],
      ['SEO and content', 'New articles and pages aimed at what your buyers search for.', 'Google'],
      ['Marketing', 'We look at what worked at launch and put the effort there.'],
      ['Lead lists', 'Fresh lists as you learn who actually buys.'],
      ['Product', 'What the first customers tell you goes back into the product.'],
    ],
    week: { Mon: [['Blog', 'New article']], Tue: [['LinkedIn', 'Customer question answered']], Thu: [['Reddit', 'Reply round']], Fri: [['LinkedIn', 'What we shipped']] },
  },
]

// Four slabs that stack: each one slides up over the last as you scroll, and the last is the goal.
export function mountGtm(el) {
  el.classList.add('dark')
  el.innerHTML = `<div class="sv-head">
    <h2 id="sv-gtm-h" class="sv-h2" data-rise>Your <span class="gt-nb">go-to-market</span> partner</h2>
    <p class="sv-lede" data-rise style="--i:1">A deployed product is not the finish. We plan the launch with you, run it on Product Hunt, Reddit, LinkedIn and the rest, and keep working with you until customers are using it.</p>
  </div>
  <ol class="gt-stack" role="list">${PHASES.map((p, i) => `<li class="gt-slab gt-s${i}" style="--i:${i}">
    <div class="gt-what"><h3>${p.tab}</h3><p>${p.title}</p></div>
    <ul class="gt-tasks" role="list">${p.tasks.map(([t, d, c]) => `<li><b>${t}</b>${c ? ch(c) : ''}<span>${d}</span></li>`).join('')}</ul>
    <div class="gt-week"><h4>Posts that week</h4><ul role="list">${DAYS.filter((d) => p.week[d]).map((d) => p.week[d].map(([c, t]) => `<li><span class="gt-day">${d}</span>${ch(c)}<span>${t}</span></li>`).join('')).join('')}</ul></div>
  </li>`).join('')}
    <li class="gt-slab gt-goal" style="--i:3"><p class="sv-serif">to your first 1,000 customers</p>
      <div><p class="gt-note">That is the target we work toward with you, not a guarantee. The weeks shown are samples: yours is written for your product.</p>
      <a class="sv-btn" href="#contact">Plan my launch</a></div></li>
  </ol>`
}
