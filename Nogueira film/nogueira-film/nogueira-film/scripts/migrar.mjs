// Gera, a partir de original.html: index.html, CSS base, dados e shader (sem redigitar nada).
import fs from 'node:fs'
import path from 'node:path'
const alvos = ['index.html','src/styles/base.css','src/data/siteConfig.js','src/generated/shaders.js']
if (!process.argv.includes('--forcar') && alvos.every((a) => fs.existsSync(a))) process.exit(0)
if (!fs.existsSync('original.html')) { console.error('Salve o HTML atual como original.html na raiz.'); process.exit(1) }
const html = fs.readFileSync('original.html','utf8').replace(/\r\n/g,'\n')
const pega = (re) => { const m = html.match(re); if (!m) throw new Error('Trecho não encontrado: ' + re); return m[1] }
const salva = (p, c) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c) }
const head = pega(/<head>([\s\S]*?)<\/head>/).replace(/<style>[\s\S]*?<\/style>/,'').replaceAll('href="assets/','href="/assets/')
const sprite = pega(/(<svg class="svg-sprite"[\s\S]*?<\/svg>)/)
salva('index.html', `<!DOCTYPE html>
<html lang="pt-BR">
<head>${head}</head>
<body id="topo">
${sprite}
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
`)
salva('src/styles/base.css', pega(/<style>([\s\S]*?)<\/style>/).replaceAll("url('./fonts/","url('/fonts/"))
const dados = pega(/(const VIDEOS = \[[\s\S]*?)\(function initNogueiraFilm/)
  .replace('const VIDEOS','export const VIDEOS').replace('const SITE_CONFIG','export const SITE_CONFIG')
const modules = [...html.matchAll(/<li class="module-card[\s\S]*?<svg[^>]*>([\s\S]*?)<\/svg>[\s\S]*?module-title">([^<]+)<\/h3>\s*<p class="module-desc">([^<]+)</g)]
  .map((m) => ({ icone: m[1].trim(), titulo: m[2], desc: m[3] }))
const faq = [...html.matchAll(/data-faq-key="([^"]+)">\s*<span>([^<]+)</g)].map((m) => ({ key: m[1], pergunta: m[2] }))
if (modules.length !== 6 || faq.length !== 6) throw new Error('Esperava 6 módulos e 6 perguntas.')
salva('src/data/siteConfig.js', `${dados}
export const MODULES = ${JSON.stringify(modules, null, 2)};
export const FAQ = ${JSON.stringify(faq, null, 2)};
`)
const lit = (tipo) => pega(new RegExp(`gl\\.${tipo}_SHADER,("(?:[^"\\\\]|\\\\.)*")`))
salva('src/generated/shaders.js', `/*! ${pega(/\/\* (Light Rays[\s\S]*?)\*\//)}*/
export const VERTEX = ${lit('VERTEX')};
export const FRAGMENT = ${lit('FRAGMENT')};
`)
console.log('Migração concluída.')
