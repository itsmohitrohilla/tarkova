// The market's mascot: a round marshmallow builder in a hard hat. Drawn once here, posed with a class:
// pose-idle (breathes and blinks), pose-wave, pose-walk, pose-fly (jetpack). Eyes follow the pointer via --ex/--ey.
// The owner asked for a cute character, not a robot, built from the Tarkova mark (2026-12-18):
// the mark's two pods are the arms and the whole mark is the badge on the hard hat.
export function mascot(pose = 'idle', label = '') {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'
  return `<svg class="mo pose-${pose}" viewBox="0 0 200 230" ${a11y}>
  <ellipse class="mo-shadow" cx="100" cy="221" rx="52" ry="7" />
  <g class="mo-jet"><path d="M70 176 q-6 26 4 40 q6-14 10-40z" /><path d="M118 176 q6 26 -4 40 q-6-14 -10-40z" /></g>
  <g class="mo-feet"><ellipse class="mo-foot l" cx="78" cy="200" rx="17" ry="11" /><ellipse class="mo-foot r" cx="122" cy="200" rx="17" ry="11" /></g>
  <g class="mo-bob">
    <g class="mo-arm l"><path transform="translate(-27.35 62) scale(6.5)" stroke-width=".74" d="M10.08 8.85L7.62 15.15C5.87 15.15 5.01 13.74 5.69 12C6.37 10.26 8.34 8.85 10.08 8.85Z" /></g>
    <g class="mo-arm r"><path transform="translate(71.35 62) scale(6.5)" stroke-width=".74" d="M18.31 12C17.63 13.74 15.66 15.15 13.92 15.15L16.38 8.85C18.13 8.85 18.99 10.26 18.31 12Z" /></g>
    <path class="mo-body" d="M100 64c44 0 72 30 72 72 0 40-30 64-72 64s-72-24-72-64c0-42 28-72 72-72z" />
    <ellipse class="mo-belly" cx="100" cy="160" rx="40" ry="28" />
    <g class="mo-hat">
      <path class="mo-dome" d="M44 96c2-34 26-52 56-52s54 18 56 52z" />
      <path class="mo-stripe" transform="translate(68 36) scale(2.7)" d="M11.64 18.31L7.44 18.31L12.36 5.69L16.56 5.69ZM18.31 12C17.63 13.74 15.66 15.15 13.92 15.15L16.38 8.85C18.13 8.85 18.99 10.26 18.31 12ZM10.08 8.85L7.62 15.15C5.87 15.15 5.01 13.74 5.69 12C6.37 10.26 8.34 8.85 10.08 8.85Z" />
      <rect class="mo-brim" x="34" y="92" width="132" height="14" rx="7" />
    </g>
    <g class="mo-face">
      <g class="mo-eyes">
        <g class="mo-eye"><ellipse cx="78" cy="132" rx="11" ry="14" /><circle class="mo-glint" cx="74" cy="126" r="4.5" /><circle class="mo-glint" cx="81" cy="138" r="2" /></g>
        <g class="mo-eye"><ellipse cx="122" cy="132" rx="11" ry="14" /><circle class="mo-glint" cx="118" cy="126" r="4.5" /><circle class="mo-glint" cx="125" cy="138" r="2" /></g>
      </g>
      <ellipse class="mo-cheek" cx="58" cy="152" rx="11" ry="7" /><ellipse class="mo-cheek" cx="142" cy="152" rx="11" ry="7" />
      <path class="mo-smile" d="M90 150q10 11 20 0" />
      <path class="mo-open" d="M88 148q12 0 24 0q-2 16-12 16t-12-16z" />
    </g>
  </g>
</svg>`
}

// Fill every [data-mascot="pose"] slot on the page.
export function mountMascots(root = document) {
  root.querySelectorAll('[data-mascot]').forEach((el) => (el.innerHTML = mascot(el.dataset.mascot, el.dataset.label || '')))
}
