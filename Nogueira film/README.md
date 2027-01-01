# Nogueira Film — React + Vite + GSAP

## Como rodar (Node 20+)
1. Salve o HTML atual completo como `original.html` na raiz (ao lado do package.json).
2. `npm install`
3. `npm run dev` (na 1ª vez gera index.html, base.css, siteConfig.js e shaders.js)
4. `npm run build` e `npm run preview`

Depois da 1ª geração, edite os arquivos gerados normalmente: eles não são sobrescritos.
`npm run migrar -- --forcar` refaz tudo a partir de original.html (apaga edições).

## Árvore
    index.html*            package.json   vite.config.js   original.html (você)
    scripts/migrar.mjs
    src/main.jsx  src/App.jsx  src/utils/tracking.jsx
    src/data/siteConfig.js*     src/generated/shaders.js*
    src/styles/base.css*        src/styles/cinema.css
    src/components/ Header ScrollProgress Hero LightRays WorkflowStrip Showcase
                    VideoModal ModulesGrid CourseOffer FaqAccordion FinalCta Footer ConsentBanner
    public/  (* = gerado pela migração)

## Onde colocar os arquivos
    public/fonts/   montserrat-latin-800-normal.woff2, -900; inter-latin-400, 500, 600, 700-normal.woff2
    public/videos/  limonada.mp4, leilao-virada.mp4, vo-dancarina.mp4,
                    poster-cobertura.webp, poster-limonada.webp, poster-leilao.webp, poster-vo.webp
    public/         nogueira-rosto.webp, nogueira.webp, nogueira-480.webp
    public/assets/  og-image.jpg (1200x630), apple-touch-icon.png (180x180)

## Deploy (Netlify ou Vercel)
- [ ] Trocar `{{DOMINIO}}` em index.html e src/data/siteConfig.js
- [ ] Trocar `{{GA4_ID}}` em src/components/ConsentBanner.jsx (sem ID, o banner não aparece)
- [ ] Enviar ao Git os arquivos gerados (ou o original.html)
- [ ] Build: `npm run build` | pasta publicada: `dist`
- [ ] Testar no celular: vídeos, menu, WhatsApp e prévia do link
