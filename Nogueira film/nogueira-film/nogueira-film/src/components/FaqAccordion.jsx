import { useRef, useState } from 'react'
import { FAQ, SITE_CONFIG } from '../data/siteConfig.js'
import { trackEvent } from '../utils/tracking.jsx'
export default function FaqAccordion() {
  const [aberto, setAberto] = useState(null)
  const botoes = useRef([])
  const alternar = (f) => {
    const abrir = aberto !== f.key
    setAberto(abrir ? f.key : null)
    if (abrir) trackEvent('faq_open', { question_id: f.key, question: f.pergunta })
  }
  const setas = (e, i) => {
    const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    botoes.current[(i + d + FAQ.length) % FAQ.length].focus()
  }
  return (
    <section id="faq" className="section section--alt" aria-labelledby="faq-titulo">
      <div className="container container--narrow">
        <div className="section-header" data-r><p className="eyebrow">Dúvidas frequentes</p><h2 id="faq-titulo" className="section-title">Perguntas rápidas antes de começar</h2></div>
        <div className="faq-list" data-r>
          {FAQ.map((f, i) => (
            <div key={f.key} className="faq-item">
              <h3><button ref={(el) => { botoes.current[i] = el }} type="button" id={`faq-btn-${i}`} className="faq-trigger" aria-expanded={aberto === f.key} aria-controls={`faq-panel-${i}`} onClick={() => alternar(f)} onKeyDown={(e) => setas(e, i)}>
                <span>{f.pergunta}</span><span className="faq-icon" aria-hidden="true">+</span></button></h3>
              <div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} data-open={aberto === f.key} className="faq-panel"><div><p className="faq-answer">{SITE_CONFIG.faqParams[f.key]}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
