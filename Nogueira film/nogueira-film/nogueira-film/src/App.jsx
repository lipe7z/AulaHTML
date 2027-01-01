import { useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'
import { FAQ, SITE_CONFIG } from './data/siteConfig.js'
import { trackEvent } from './utils/tracking.jsx'
import Header from './components/Header.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './components/Hero.jsx'
import WorkflowStrip from './components/WorkflowStrip.jsx'
import Showcase from './components/Showcase.jsx'
import ModulesGrid from './components/ModulesGrid.jsx'
import CourseOffer from './components/CourseOffer.jsx'
import FaqAccordion from './components/FaqAccordion.jsx'
import FinalCta from './components/FinalCta.jsx'
import Footer from './components/Footer.jsx'
import ConsentBanner from './components/ConsentBanner.jsx'
gsap.registerPlugin(useGSAP, ScrollTrigger, Flip)

export default function App() {
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set('[data-r]', { opacity: 0, y: 18 })
      ScrollTrigger.batch('[data-r]', { start: 'top 92%', once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', overwrite: true }) })
    })
  })
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)
    const clique = (e) => {
      const a = e.target.closest('a[data-wpp]')
      if (!a) return
      const { wpp, videoId, categoria, planId, planName } = a.dataset
      if (planId) trackEvent('select_plan', { plano_id: planId, plano_nome: planName })
      trackEvent('whatsapp_click', { origem: wpp, video_id: videoId, categoria, plano_id: planId })
    }
    document.addEventListener('click', clique)
    const el = document.getElementById('schema-jsonld')
    try {
      const s = JSON.parse(el.textContent)
      for (const n of s['@graph']) {
        if (n['@type'] === 'Course') Object.assign(n.provider, { name: SITE_CONFIG.brandName, sameAs: SITE_CONFIG.instagramUrl })
        if (n['@type'] === 'FAQPage') n.mainEntity = FAQ.map((f) => ({ '@type': 'Question', name: f.pergunta, acceptedAnswer: { '@type': 'Answer', text: SITE_CONFIG.faqParams[f.key] } }))
      }
      el.textContent = JSON.stringify(s)
    } catch { /* mantém o estático */ }
    return () => { document.removeEventListener('click', clique); window.removeEventListener('load', refresh) }
  }, [])
  return (<>
    <div className="film-grain" aria-hidden="true" />
    <a href="#conteudo-principal" className="sr-only skip-link">Pular para o conteúdo principal</a>
    <ScrollProgress /><Header />
    <main id="conteudo-principal">
      <Hero /><WorkflowStrip /><Showcase /><ModulesGrid /><CourseOffer /><FaqAccordion /><FinalCta />
    </main>
    <Footer /><ConsentBanner />
  </>)
}
