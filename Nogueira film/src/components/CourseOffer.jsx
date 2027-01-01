import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { SITE_CONFIG } from '../data/siteConfig.js'
import { Icon, buildWhatsAppUrl } from '../utils/tracking.jsx'
export default function CourseOffer() {
  const ref = useRef(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '.plans-grid', start: 'top 80%', once: true } })
        .from('.plan-card', { scale: 0.98, y: 16, opacity: 0, duration: 0.8, ease: 'power3.out' })
        .from('.plan-check path', { strokeDashoffset: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, 0.25)
    })
  }, { scope: ref })
  return (
    <section ref={ref} id="formatos" className="section" aria-labelledby="formatos-titulo">
      <div className="container">
        <div className="section-header" data-r>
          <p className="eyebrow">O curso</p><h2 id="formatos-titulo" className="section-title">Entre para o curso</h2>
          <p className="section-lead">Um curso só, do roteiro à publicação. Chame no WhatsApp para entrar.</p>
        </div>
        <div className="plans-grid">
          {SITE_CONFIG.planos.map((p) => (
            <article key={p.id} className="plan-card is-featured">
              <div className="plan-card-inner">
                <div>
                  <div className="plan-top"><span className="plan-tag">{p.tag}</span><span className="plan-badge">{p.badge}</span></div>
                  <h3 className="plan-title">{p.titulo}</h3>
                  <p className="plan-ideal">{p.ideal}</p>
                  <ul className="plan-features">{p.itens.map((i) => (
                    <li key={i}><span className="plan-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="m5 12 4.5 4.5L19 7" pathLength="1" strokeDasharray="1" /></svg></span><span>{i}</span></li>
                  ))}</ul>
                </div>
                <div className="plan-aside">
                  <p className="plan-price-note">{p.observacaoPreco}</p>
                  <p className="plan-price-label">{SITE_CONFIG.showPrices && p.preco ? p.preco : 'Valor pelo WhatsApp'}</p>
                  <a className="btn btn--full btn--wpp btn--lg" href={buildWhatsAppUrl(p.whatsappMsg)} target="_blank" rel="noopener noreferrer"
                    data-wpp={`plano_${p.id}`} data-plan-id={p.id} data-plan-name={p.titulo}><Icon id="wpp" /><span>{p.ctaLabel}</span></a>
                  <p className="plan-guarantee"><Icon id="shield" className="icon icon--sm" /><span>Desistência em até 7 dias (art. 49 do CDC).</span></p>
                </div>
              </div>
            </article>
          ))}
        </div>
        {SITE_CONFIG.depoimentos.length > 0 && (
          <div className="testimonials-wrap testimonials-grid">{SITE_CONFIG.depoimentos.map((d) => (
            <figure key={d.autor} className="testimonial-card"><blockquote className="testimonial-quote">“{d.texto}”</blockquote>
              <figcaption><p className="testimonial-author">{d.autor}</p><p className="testimonial-role">{[d.cargo, d.empresa].filter(Boolean).join(', ')}</p></figcaption></figure>
          ))}</div>
        )}
      </div>
    </section>
  )
}
