import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Icon, buildWhatsAppUrl, trackEvent } from '../utils/tracking.jsx'
const reduzido = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export default function VideoModal({ video, lista, onTroca, onClose }) {
  const fundo = useRef(null), palco = useRef(null), player = useRef(null), fechar = useRef(null)
  const [erro, setErro] = useState(false)
  const { contextSafe } = useGSAP(() => {
    if (reduzido()) return
    gsap.from(fundo.current, { opacity: 0, duration: 0.25, ease: 'power2.out' })
    gsap.from('.video-modal-dialog', { scale: 0.96, y: 16, duration: 0.45, ease: 'power3.out' })
  }, { scope: fundo })
  const sair = contextSafe(() => {
    player.current?.pause()
    gsap.to(fundo.current, { opacity: 0, duration: reduzido() ? 0 : 0.2, onComplete: onClose })
  })
  const passo = (d) => onTroca(lista[(lista.indexOf(video) + d + lista.length) % lista.length])
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    fechar.current.focus({ preventScroll: true })
    return () => { document.body.style.overflow = '' }
  }, [])
  useEffect(() => {
    setErro(false)
    const v = document.createElement('video')
    const destruir = () => { v.onerror = null; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); player.current = null }
    Object.assign(v, { className: 'modal-video', controls: true, autoplay: true, playsInline: true, preload: 'auto', poster: video.poster })
    v.setAttribute('aria-label', video.titulo)
    v.onerror = () => { trackEvent('video_load_error', { video_id: video.id, categoria: video.categoria, src: video.src }); destruir(); setErro(true) }
    v.src = video.src
    palco.current.prepend(v)
    player.current = v
    v.play()?.catch(() => {})
    trackEvent('open_video_modal', { video_id: video.id, categoria: video.categoria, status: video.status })
    return destruir
  }, [video])
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); sair(); return }
      if (e.key !== 'Tab') return
      const f = [...fundo.current.querySelectorAll('a[href], button, video')]
      const a = f[0], z = f[f.length - 1]
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  })
  return createPortal(
    <div ref={fundo} className="video-modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="modal-video-title" onClick={(e) => e.target === e.currentTarget && sair()}>
      <div className="video-modal-dialog">
        <div className="modal-header">
          <div className="modal-heading-wrap"><p className="modal-cat">{video.categoriaLabel}</p><p id="modal-video-title" className="modal-title">{video.titulo}</p></div>
          <button ref={fechar} type="button" className="modal-close" aria-label="Fechar player de vídeo" onClick={sair}>✕</button>
        </div>
        <div className="modal-stage-area"><div className="modal-stage" ref={palco}>
          {erro && <div className="modal-fallback"><div className="cover-art" aria-hidden="true" /><div className="modal-fallback-card" role="status">
            <p className="modal-fallback-title">Vídeo temporariamente indisponível</p><p className="modal-fallback-text">Chame no WhatsApp para receber este exemplo.</p></div></div>}
        </div></div>
        <div className="modal-footer">
          <div className="modal-controls">
            <button type="button" className="btn btn--secondary btn--full" aria-label="Vídeo anterior" onClick={() => passo(-1)}>‹ Anterior</button>
            <button type="button" className="btn btn--secondary btn--full" aria-label="Próximo vídeo" onClick={() => passo(1)}>Próximo ›</button>
          </div>
          <a className="btn btn--wpp btn--full" href={buildWhatsAppUrl(video.whatsappMsg)} target="_blank" rel="noopener noreferrer"
            data-wpp="modal_video" data-video-id={video.id} data-categoria={video.categoria} onClick={() => player.current?.pause()}><Icon id="wpp" /><span>Quero aprender a fazer</span></a>
        </div>
      </div>
    </div>, document.body)
}
