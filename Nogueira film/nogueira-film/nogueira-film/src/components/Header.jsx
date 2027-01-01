import { useEffect, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { wpp } from '../utils/tracking.jsx'
const LINKS = [['vitrine', 'Exemplos'], ['processo', 'Conteúdo'], ['formatos', 'Curso'], ['faq', 'Dúvidas']]
export default function Header() {
  const [open, setOpen] = useState(false)
  const [rolou, setRolou] = useState(false)
  const [ativo, setAtivo] = useState('')
  useGSAP(() => {
    LINKS.forEach(([id]) => ScrollTrigger.create({ trigger: document.getElementById(id), start: 'top 50%', end: 'bottom 50%',
      onToggle: (s) => setAtivo((a) => (s.isActive ? id : a === id ? '' : a)) }))
  })
  useEffect(() => {
    const scroll = () => setRolou(window.scrollY > 16)
    const fora = (e) => { if (!e.target.closest('.site-header')) setOpen(false) }
    const tecla = (e) => { if (e.key === 'Escape') setOpen(false) }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('click', fora)
    document.addEventListener('keydown', tecla)
    return () => { window.removeEventListener('scroll', scroll); document.removeEventListener('click', fora); document.removeEventListener('keydown', tecla) }
  }, [])
  return (
    <header className={`site-header${rolou ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#topo" className="brand-link" aria-label="Nogueira Film — Voltar ao topo">
          <img className="brand-avatar" src="/nogueira-rosto.webp" alt="" width="40" height="40" />
          <span className="brand-name">Nogueira <span className="accent-text">Film</span></span>
        </a>
        <nav id="header-nav" className={`header-nav${open ? ' is-open' : ''}`} aria-label="Navegação principal" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} aria-current={ativo === id ? 'location' : undefined}>{t}</a>)}
          <a {...wpp('header')} className="btn btn--wpp btn--sm mobile-nav-cta">Entrar no curso</a>
        </nav>
        <a {...wpp('header')} className="btn btn--wpp btn--sm header-cta">Entrar no curso</a>
        <button type="button" className="menu-btn" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="header-nav" onClick={() => setOpen(!open)}>
          <svg className="menu-icon" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line className="line-top" x1="4" y1="7" x2="20" y2="7" /><line className="line-mid" x1="4" y1="12" x2="20" y2="12" /><line className="line-bot" x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>
    </header>
  )
}
