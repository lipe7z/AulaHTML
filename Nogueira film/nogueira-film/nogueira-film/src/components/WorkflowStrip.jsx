import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MODULES } from '../data/siteConfig.js'
export default function WorkflowStrip() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const ul = ref.current.querySelector('ul')
      gsap.fromTo(ul, { x: 48 }, { x: () => Math.min(-48, window.innerWidth - ul.scrollWidth - 24), ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1.2, invalidateOnRefresh: true } })
    })
  }, { scope: ref })
  return <div ref={ref} className="strip"><ul aria-label="Etapas do curso">{MODULES.map((m) => <li key={m.titulo}>{m.titulo}</li>)}</ul></div>
}
