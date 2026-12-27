# Uso: coloque ao lado do seu index.html e rode:  python atualizar_site.py
import re, sys, shutil, datetime

VIDEOS_JS = r"""const VIDEOS = [
      { id: 'cobertura-luxo', arquivo: 'cobertura-luxo', capa: 'cobertura', categoria: 'imobiliario', categoriaLabel: 'Alto Padrão / Imobiliário',
        titulo: 'A Cobertura — Alto Padrão', resumo: 'História cinematográfica em 3D que prende atenção e valoriza imóveis de luxo.', duracao: '0:21' },
      { id: 'leilao-virada', arquivo: 'leilao-virada', capa: 'leilao', categoria: 'historias', categoriaLabel: 'Histórias para Redes',
        titulo: 'O Leilão — A Virada', resumo: 'Quem foi subestimado responde com um lance alto no leilão.', duracao: '0:20' },
      { id: 'vo-dancarina', arquivo: 'vo-dancarina', capa: 'vo', categoria: 'historias', categoriaLabel: 'Histórias para Redes',
        titulo: 'A Vó que Dança', resumo: 'Vó e neto celebram a repercussão de um vídeo de dança.', duracao: '0:14' }
    ];

    """

AFTER_CONFIG = r"""videos: VIDEOS
    };

    VIDEOS.forEach((v) => {
      v.status = 'publicado';
      v.src = `${SITE_CONFIG.VIDEO_BASE_URL}${v.arquivo}.mp4`;
      v.poster = `${SITE_CONFIG.VIDEO_BASE_URL}poster-${v.capa}.webp`;
      v.whatsappMsg = `Quero um vídeo em IA no estilo de ${v.titulo} para o meu negócio`;
    });"""

FILTERS = r"""new Map(SITE_CONFIG.videos.map((v) => [v.categoria, v.categoriaLabel])).forEach((label, key) => {
        filterBar.insertAdjacentHTML('beforeend', `<button type="button" data-filter="${escapeHtml(key)}" aria-pressed="false" class="filter-pill">${escapeHtml(label)}</button>`);
      });
      const filterButtons = Array.from("""

MODAL = r"""// --- 6. Modal player: um único <video>, criado só no clique ---
      const $ = (id) => document.getElementById(id);
      const backdrop = $('video-modal');
      const dialog = $('video-modal-dialog');
      const closeBtn = $('modal-close-btn');
      const stage = backdrop.querySelector('.modal-stage');
      const fallback = $('modal-fallback');
      const wppCta = $('modal-wpp-cta');
      let player = null;
      let current = null;
      let lastFocus = null;

      function destroyPlayer() {
        if (!player) return;
        player.onerror = null;
        player.pause();
        player.removeAttribute('src');
        player.load();
        player.remove();
        player = null;
      }

      function showVideo(video) {
        destroyPlayer();
        current = video;
        fallback.hidden = true;
        $('modal-video-category').textContent = video.categoriaLabel;
        $('modal-video-title').textContent = video.titulo;
        wppCta.href = buildWhatsAppUrl(video.whatsappMsg);
        Object.assign(wppCta.dataset, { wpp: 'modal_video', videoId: video.id, categoria: video.categoria });

        player = document.createElement('video');
        player.className = 'modal-video';
        player.controls = true;
        player.autoplay = true;
        player.preload = 'auto';
        player.setAttribute('playsinline', '');
        player.setAttribute('webkit-playsinline', '');
        player.setAttribute('aria-label', video.titulo);
        player.poster = video.poster;
        player.onerror = () => {
          trackEvent('video_load_error', { video_id: video.id, categoria: video.categoria, src: video.src });
          destroyPlayer();
          $('modal-fallback-title').textContent = 'Vídeo temporariamente indisponível';
          $('modal-fallback-desc').textContent = 'Chame no WhatsApp para receber este exemplo.';
          fallback.hidden = false;
        };
        player.src = safeUrl(video.src);
        stage.prepend(player);
        const playing = player.play();
        if (playing) playing.catch(() => {});
        trackEvent('open_video_modal', { video_id: video.id, categoria: video.categoria, status: video.status });
      }

      function openVideoModal(id, trigger) {
        const video = SITE_CONFIG.videos.find((v) => v.id === id);
        if (!video) return;
        lastFocus = trigger || document.activeElement;
        backdrop.classList.add('is-open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        showVideo(video);
        window.setTimeout(() => closeBtn.focus({ preventScroll: true }), 40);
      }

      function closeVideoModal() {
        destroyPlayer();
        current = null;
        backdrop.classList.remove('is-open');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus({ preventScroll: true });
      }

      function step(dir) {
        const list = currentRenderedVideos.includes(current) ? currentRenderedVideos : SITE_CONFIG.videos;
        showVideo(list[(list.indexOf(current) + dir + list.length) % list.length]);
      }

      $('modal-prev-btn').addEventListener('click', () => step(-1));
      $('modal-next-btn').addEventListener('click', () => step(1));
      closeBtn.addEventListener('click', closeVideoModal);
      wppCta.addEventListener('click', () => player && player.pause());
      backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeVideoModal(); });
      $('hero-stage-btn').addEventListener('click', (e) => {
        trackEvent('hero_stage_click', { target_video_id: heroFeaturedVideo.id });
        openVideoModal(heroFeaturedVideo.id, e.currentTarget);
      });
      gridEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open-video]');
        if (btn) openVideoModal(btn.dataset.openVideo, btn);
      });
      document.addEventListener('keydown', (e) => {
        if (!current) return;
        if (e.key === 'Escape') { e.preventDefault(); closeVideoModal(); return; }
        if (e.key !== 'Tab') return;
        const items = Array.from(dialog.querySelectorAll('a[href], button, video')).filter((el) => el.offsetParent !== null);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });

      """

NAV = """<div class="modal-controls">
          <button id="modal-prev-btn" type="button" class="btn btn--secondary btn--full" aria-label="Vídeo anterior">‹ Anterior</button>
          <button id="modal-next-btn" type="button" class="btn btn--secondary btn--full" aria-label="Próximo vídeo">Próximo ›</button>
        </div>

        """

CSS = """  .video-modal-backdrop { visibility: hidden; transition: opacity .24s ease, visibility .24s; }
    .video-modal-backdrop.is-open { visibility: visible; }
    .modal-video { object-fit: contain; }
    @media (min-height: 541px) { .modal-stage { max-height: min(82vh, calc(92dvh - 210px)); } }
  </style>"""

BASE = 'https://SEU-DOMINIO-AQUI.com.br/'
hoje = datetime.date.today().isoformat()
SCHEMA = ''.join(
    f'{{"@type":"VideoObject","name":"{n}","description":"{d}","thumbnailUrl":"{BASE}videos/poster-{c}.webp",'
    f'"contentUrl":"{BASE}videos/{a}.mp4","duration":"PT{s}S","uploadDate":"{hoje}"}},\n      '
    for n, d, a, c, s in [
        ('A Cobertura — Alto Padrão', 'Animação 3D sobre a venda de uma cobertura de alto padrão.', 'cobertura-luxo', 'cobertura', 21),
        ('O Leilão — A Virada', 'Animação 3D com reviravolta em um leilão de arte.', 'leilao-virada', 'leilao', 20),
        ('A Vó que Dança', 'Animação 3D de uma avó dançando para a câmera do celular.', 'vo-dancarina', 'vo', 14)])

html = open('index.html', encoding='utf-8').read()
if 'modal-prev-btn' in html:
    sys.exit('Este index.html já foi atualizado.')

def troca(padrao, novo, todas=False):
    global html
    html, n = re.subn(padrao, lambda m: novo(m) if callable(novo) else novo, html, count=0 if todas else 1, flags=re.S)
    if not n:
        sys.exit(f'Trecho não encontrado, nada foi alterado: {padrao}')

def lit(a, b, todas=False):
    troca(re.escape(a), b, todas)

troca(r'\{\s*"@type": "FAQPage",', lambda m: SCHEMA + m[0])
troca(r'\s*<button type="button" data-filter="(?:anuncio|produto|mascote)".*?</button>', '', True)
lit('<div id="hero-stage-art" class="cover-art" aria-hidden="true"></div>',
    '<img src="./videos/poster-cobertura.webp" alt="" class="hero-stage-poster" width="720" height="1280" loading="eager" fetchpriority="high" decoding="async">')
lit('Entrega vertical pronta para rodar', 'A Cobertura — Alto Padrão', True)
lit('Reels · Stories · TikTok · Shorts', 'Toque para assistir com som · 0:21', True)
lit('Abrir prévia vertical 9:16 em destaque', 'Assistir ao vídeo A Cobertura')
lit('Toque no palco para ver a prévia ou', 'Toque para assistir ou')
lit('toque para abrir a prévia ou pedir exemplos recentes para o seu segmento', 'toque para assistir com som')
troca(r'<video id="modal-video-el"[^>]*></video>', '')
troca(r'<button id="modal-center-play".*?</button>', '')
troca(r'<div id="modal-controls-bar".*?(?=<a\s+id="modal-wpp-cta")', NAV)
troca(r'/\*\*\s*\* LISTA DE VÍDEOS.*?(?=/\*\*\s*\* CONFIGURAÇÃO CENTRAL)', VIDEOS_JS)
lit("brandName: 'Nogueira Film',", "VIDEO_BASE_URL: './videos/',\n      brandName: 'Nogueira Film',")
lit("videoId: 'anuncio-01',", "videoId: 'cobertura-luxo',")
troca(r'videos: VIDEOS\s*\};', AFTER_CONFIG)
lit('${getCoverMarkup(video.categoria, `card-${video.id}`)}', '')
lit('class="video-poster" loading="lazy" decoding="async" onerror="this.remove()"', 'class="video-poster" width="720" height="1280" loading="lazy" decoding="async"')
lit('const filterButtons = Array.from(', FILTERS)
troca(r'// --- 6\. Modal Player.*?(?=// --- 7\. FAQ)', MODAL)
lit('  </style>', CSS)

shutil.copy('index.html', 'index.original.html')
open('index.html', 'w', encoding='utf-8').write(html)
print('index.html atualizado (cópia antiga em index.original.html).')
