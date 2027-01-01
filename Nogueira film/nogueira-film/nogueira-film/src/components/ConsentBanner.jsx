import { useEffect, useState } from 'react'
const ID = '{{GA4_ID}}'
function carregar() {
  if (document.getElementById('ga4')) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date()); window.gtag('config', ID)
  const s = Object.assign(document.createElement('script'), { id: 'ga4', async: true, src: `https://www.googletagmanager.com/gtag/js?id=${ID}` })
  document.head.append(s)
}
export default function ConsentBanner() {
  const [ver, setVer] = useState(false)
  useEffect(() => {
    if (ID.startsWith('{')) return
    let c
    try { c = localStorage.getItem('nf-consent') } catch { /* bloqueado */ }
    if (c === 'sim') carregar()
    else if (c !== 'nao') setVer(true)
  }, [])
  const escolher = (v) => {
    try { localStorage.setItem('nf-consent', v) } catch { /* bloqueado */ }
    setVer(false)
    if (v === 'sim') carregar()
  }
  if (!ver) return null
  return (
    <div className="consent" role="region" aria-label="Privacidade">
      <p>Usamos o Google Analytics para medir visitas e cliques.</p>
      <button type="button" className="btn btn--secondary btn--sm" onClick={() => escolher('nao')}>Recusar</button>
      <button type="button" className="btn btn--wpp btn--sm" onClick={() => escolher('sim')}>Aceitar</button>
    </div>
  )
}
