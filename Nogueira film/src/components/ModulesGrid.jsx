import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MODULES } from '../data/siteConfig.js'
export default function ModulesGrid() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const trecho = { trigger: '.modules-wrap', start: 'top 80%', end: 'bottom 60%', scrub: 1 }
      gsap.fromTo('.mod-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: trecho })
      gsap.fromTo('.module-num', { opacity: 0.25 }, { opacity: 1, stagger: 0.2, scrollTrigger: trecho })
    })
  }, { scope: ref })
  return (
    <section ref={ref} id="processo" className="section section--alt" aria-labelledby="processo-titulo">
      <div className="container">
        <div className="section-header" data-r><p className="eyebrow">O que você aprende</p><h2 id="processo-titulo" className="section-title">Do roteiro ao vídeo pronto</h2></div>
        <div className="modules-wrap">
          <div className="mod-line" aria-hidden="true" />
          <ol className="modules-grid">
            {MODULES.map((m, i) => (
              <li key={m.titulo} className="module-card" data-r>
                <div className="module-head">
                  <span className="module-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: m.icone }} /></span>
                  <span className="module-num" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="module-title">{m.titulo}</h3>
                <p className="module-desc">{m.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
