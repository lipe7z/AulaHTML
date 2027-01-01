import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Icon, wpp } from '../utils/tracking.jsx'
export default function FinalCta() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.cta-char', { y: 30 }, { y: -10, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 } })
    })
  }, { scope: ref })
  return (
    <section ref={ref} className="section cta-section" aria-labelledby="cta-final-titulo">
      <div className="container container--narrow"><div className="cta-box"><div className="cta-box-inner">
        <div className="cta-media"><img className="cta-char" src="/nogueira.webp" srcSet="/nogueira-480.webp 480w, /nogueira.webp 900w" sizes="(max-width:767px) 260px, 460px" alt="" width="900" height="1402" loading="lazy" /></div>
        <div className="cta-content">
          <p className="eyebrow">Comece agora</p><h2 id="cta-final-titulo" className="cta-title" data-r>Seu primeiro vídeo com IA começa aqui.</h2>
          <p className="cta-desc" data-r>Chame no WhatsApp e entre no curso por R$ 35 no lançamento.</p>
          <div className="cta-actions" data-r><a {...wpp('ctaFinal')} className="btn btn--wpp btn--lg"><Icon id="wpp" className="icon icon--lg" /><span>Quero entrar no curso</span></a></div>
        </div>
      </div></div></div>
    </section>
  )
}
