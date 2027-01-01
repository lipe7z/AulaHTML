import { SITE_CONFIG } from '../data/siteConfig.js'
export function trackEvent(nome, dados = {}) {
  try {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: nome, ...dados })
    window.gtag?.('event', nome, dados)
    window.fbq?.('trackCustom', nome, dados)
  } catch { /* silencioso */ }
}
export const buildWhatsAppUrl = (msg) =>
  `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg || SITE_CONFIG.defaultMessage)}`
export const wpp = (origem) => ({
  'data-wpp': origem, target: '_blank', rel: 'noopener noreferrer',
  href: buildWhatsAppUrl(SITE_CONFIG.messages[origem]),
})
export const Icon = ({ id, className = 'icon' }) => <svg className={className} aria-hidden="true"><use href={`#icon-${id}`} /></svg>
