import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Les lignes du grand titre montent une fois : c'est le point focal de la page.
export function revealTitle(lines) {
  if (reducedMotion() || !lines.length) return
  gsap.from(lines, { yPercent: 105, duration: 0.8, ease: 'power3.out', stagger: 0.12 })
}

// Les filets se tracent à l'arrivée de chaque rubrique, comme une page qu'on tourne.
export function drawRules(root) {
  if (reducedMotion()) return []
  return Array.from(root.querySelectorAll('[data-rule]')).map((el) =>
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    })
  )
}

// Les étapes d'un schéma apparaissent dans l'ordre du flux.
export function revealSteps(root) {
  if (reducedMotion()) return []
  return Array.from(root.querySelectorAll('[data-flow]')).map((flow) =>
    gsap.from(flow.querySelectorAll('[data-step]'), {
      opacity: 0,
      x: -12,
      duration: 0.45,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: { trigger: flow, start: 'top 85%', once: true }
    })
  )
}

export function killAll(tweens) {
  tweens.forEach((tw) => {
    tw.scrollTrigger?.kill()
    tw.kill()
  })
}
