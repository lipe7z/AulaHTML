import { SITE_CONFIG } from '../data/siteConfig.js'
import { Icon, wpp } from '../utils/tracking.jsx'
export default function Footer() {
  return (
    <footer className="site-footer"><div className="container footer-inner">
      <div className="footer-brand"><strong>Nogueira <span className="accent-text">Film</span></strong><span>© {new Date().getFullYear()}</span></div>
      <div className="footer-links">
        <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer"><Icon id="ig" className="icon icon--sm" /><span>{SITE_CONFIG.instagramHandle}</span></a>
        <a {...wpp('footer')} className="is-wpp"><Icon id="wpp" className="icon icon--sm" /><span>WhatsApp</span></a>
      </div>
    </div></footer>
  )
}
