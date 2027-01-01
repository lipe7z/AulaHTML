import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Flip } from 'gsap/Flip'
import { VIDEOS } from '../data/siteConfig.js'
import { Icon, trackEvent } from '../utils/tracking.jsx'
import VideoModal from './VideoModal.jsx'
const CATS = [...new Map(VIDEOS.map((v) => [v.categoria, v.categoriaLabel]))]
export default function Showcase() {
  const ref = useRef(null), grid = useRef(null), origem = useRef(null)
  const [filtro, setFiltro] = useState('todos')
  const [slide, setSlide] = useState(0)
  const [atual, setAtual] = useState(null)
  const lista = VIDEOS.filter((v) => filtro === 'todos' || v.categoria === filtro)
  const { contextSafe } = useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.video-card', { clipPath: 'inset(8% 0% 0% 0% round 20px)', y: 20, opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: grid.current, start: 'top 85%', once: true } })
    })
  }, { scope: ref })
  const filtrar = contextSafe((key) => {
    if (key === filtro) return
    const estado = Flip.getState(grid.current.children)
    flushSync(() => { setFiltro(key); setSlide(0) })
    grid.current.scrollLeft = 0
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) Flip.from(estado, { duration: 0.6, ease: 'power3.out', absolute: true })
    trackEvent('filter_videos', { categoria: key })
  })
  const cards = () => [...grid.current.children].filter((c) => !c.hidden)
  const onScroll = () => {
    const x = grid.current.getBoundingClientRect().left
    const d = cards().map((c) => Math.abs(c.getBoundingClientRect().left - x))
    setSlide(d.indexOf(Math.min(...d)))
  }
  return (
    <section ref={ref} id="vitrine" className="section" aria-labelledby="vitrine-titulo">
      <div className="container">
        <div className="section-header" data-r>
          <p className="eyebrow">Exemplos</p><h2 id="vitrine-titulo" className="section-title">Vídeos que você vai aprender a fazer</h2>
          <p className="section-lead">Toque para assistir com som. Eles são a referência do curso.</p>
        </div>
        {CATS.length > 1 && (
          <div className="filter-bar" role="group" aria-label="Filtrar vídeos por categoria">
            {[['todos', 'Todos'], ...CATS].map(([k, t]) => <button key={k} type="button" className="filter-pill" aria-pressed={filtro === k} onClick={() => filtrar(k)}>{t}</button>)}
          </div>
        )}
        <p className="sr-only" aria-live="polite">{`${lista.length} vídeos exibidos.`}</p>
        <div ref={grid} className="video-grid" onScroll={onScroll}>
          {VIDEOS.map((v) => (
            <article key={v.id} className="video-card" hidden={!lista.includes(v)}>
              <button type="button" className="video-trigger" aria-label={`Assistir: ${v.titulo} — ${v.categoriaLabel}, duração ${v.duracao}`}
                onClick={(e) => { origem.current = e.currentTarget; setAtual(v) }}>
                <img src={v.poster} alt="" className="video-poster" width="720" height="1280" loading="lazy" decoding="async" />
                <div className="video-scrim" aria-hidden="true" />
                <div className="video-top-row"><span className="video-cat-pill">{v.categoriaLabel}</span><span className="video-duration-pill"><Icon id="play" />{v.duracao}</span></div>
                <span className="video-play-badge" aria-hidden="true"><span className="video-play-circle"><Icon id="play" className="icon icon--lg" /></span></span>
                <div className="video-caption">
                  {v.views && <p className="video-views"><Icon id="eye" /><span>{v.views}</span></p>}
                  <h3 className="video-title">{v.titulo}</h3>
                  <p className="video-summary">{v.resumo}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
        {lista.length > 1 && (
          <div className="carousel-dots" role="group" aria-label="Navegar entre os cards da vitrine">
            {lista.map((v, i) => <button key={v.id} type="button" className="carousel-dot" aria-label={`Ir para vídeo ${i + 1} de ${lista.length}`} aria-current={i === slide}
              onClick={() => cards()[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })}><span /></button>)}
          </div>
        )}
      </div>
      {atual && <VideoModal video={atual} lista={lista} onTroca={setAtual} onClose={() => { setAtual(null); origem.current?.focus({ preventScroll: true }) }} />}
    </section>
  )
}
