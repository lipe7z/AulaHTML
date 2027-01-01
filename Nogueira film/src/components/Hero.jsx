import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import LightRays from './LightRays.jsx'
import { Icon, wpp } from '../utils/tracking.jsx'
export default function Hero() {
  const ref = useRef(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { duration: 0.9, ease: 'expo.out' } })
        .from('.line > span', { yPercent: 100, stagger: 0.08 }, 0)
        .from('[data-h]', { y: 16, opacity: 0.35, duration: 0.65, stagger: 0.07, ease: 'power3.out' }, 0.1)
        .fromTo('.hero-frame', { clipPath: 'inset(4% 0% 4% 0% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', clearProps: 'clipPath' }, 0)
        .fromTo('.hero-shot', { scale: 1.05 }, { scale: 1, clearProps: 'transform' }, 0)
    })
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to('.hero-stage-wrap', { y: 40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: 1 } })
    })
  }, { scope: ref })
  return (
    <section ref={ref} id="hero" className="hero">
      <LightRays />
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            <span className="line"><span>Curso de </span></span>
            <span className="line"><span>vídeos 3D </span></span>
            <span className="line"><span className="text-gradient">com IA</span></span>
          </h1>
          <p data-h className="hero-subtitle">Aprenda a criar personagem, cenas e legendas como as dos vídeos desta página.</p>
          <div data-h><p className="hero-price"><span className="hero-price-dot" aria-hidden="true" /><span>Preço de lançamento</span><span className="hero-price-sep" aria-hidden="true" /><strong>R$ 35</strong></p></div>
          <div data-h className="hero-actions">
            <a {...wpp('hero')} className="btn btn--wpp btn--lg"><Icon id="wpp" className="icon icon--lg" /><span>Quero entrar no curso</span></a>
            <a href="#vitrine" className="btn btn--glass btn--lg"><span>Ver exemplos</span><Icon id="arrow-down" className="icon icon--sm" /></a>
          </div>
          <ul data-h className="hero-perks">
            <li><Icon id="check" /><span>Formato vertical 9:16</span></li>
            <li><Icon id="check" /><span>Sem câmera nem ator</span></li>
            <li><Icon id="shield" /><span>Passo a passo</span></li>
          </ul>
        </div>
        <div className="hero-stage-wrap">
          <div className="hero-frame"><div className="hero-frame-inner">
            <img className="hero-shot" src="/videos/poster-cobertura.webp" alt="Cena do vídeo A Cobertura, feito com IA" width="720" height="1280" fetchPriority="high" />
          </div></div>
        </div>
      </div>
    </section>
  )
}
