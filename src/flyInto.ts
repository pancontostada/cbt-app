import { prefersReducedMotion } from './motion'

// Sucks a copy of an element into one of the top bar's icons, which gives a little gulp.
export async function flyInto(source: Element | null | undefined, iconId: 'gallery-icon' | 'backpack-icon') {
  const icon = document.getElementById(iconId)
  if (!source || !icon || prefersReducedMotion()) return
  const from = source.getBoundingClientRect()
  const to = icon.getBoundingClientRect()
  const copy = source.cloneNode(true) as HTMLElement
  copy.setAttribute('class', `${source.getAttribute('class')} flying`)
  Object.assign(copy.style, {
    left: `${from.x}px`,
    top: `${from.y}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  })
  document.body.append(copy)
  const x = to.x + to.width / 2 - (from.x + from.width / 2)
  const y = to.y + to.height / 2 - (from.y + from.height / 2)
  try {
    await copy.animate(
      [
        { transform: 'none' },
        { transform: 'scale(1.25) rotate(-8deg)', offset: 0.25 },
        { transform: `translate(${x * 0.5}px, ${y * 0.35}px) scale(.8, 1) rotate(140deg)`, offset: 0.6 },
        { transform: `translate(${x}px, ${y}px) scale(.05) rotate(540deg)` },
      ],
      { duration: 1300, easing: 'ease-in', fill: 'forwards' },
    ).finished
  } finally {
    copy.remove()
  }
  icon.animate(
    [{ transform: 'none' }, { transform: 'scale(1.45, 1.2)' }, { transform: 'scale(.85, 1.1)' }, { transform: 'none' }],
    { duration: 500 },
  )
}
