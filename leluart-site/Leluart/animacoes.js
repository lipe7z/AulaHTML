/* Animações do site LELUART Cabelos, sem bibliotecas.
   Coloque no index.html, logo acima de </head>:
   <script src="animacoes.js"></script>                                  */
(function () {
  var css = `
  /* barra laranja que mostra o quanto a página já rolou */
  .site-header::after{content:"";position:absolute;left:0;bottom:-3px;width:100%;height:3px;
    background:var(--orange);transform-origin:left;transform:scaleX(var(--scroll,0))}

  @media (prefers-reduced-motion:no-preference){
    @keyframes lel-sobe{from{opacity:0;translate:0 26px}}
    @keyframes lel-carimbo{from{opacity:0;scale:1.6}60%{opacity:1;scale:.94}}
    @keyframes lel-pincel{from{clip-path:inset(-15% 100% -15% -5%)}to{clip-path:inset(-15% -5% -15% -5%)}}
    @keyframes lel-cola{from{opacity:0;translate:0 34px;rotate:var(--giro,-3deg)}}
    @keyframes lel-balanca{50%{rotate:-10deg;scale:1.07}}
    @keyframes lel-passo{from{opacity:0;translate:30px 0}}
    @keyframes lel-menu{from{opacity:0;translate:0 -12px}}
    @keyframes lel-some{from{opacity:0}}
    @keyframes lel-pop{from{scale:.82}60%{scale:1.06}}
    @keyframes lel-imprime{from{clip-path:inset(-20px -20px 100% -20px)}to{clip-path:inset(-20px)}}

    /* topo do site: entra ao abrir */
    .hero-copy>*{animation:lel-sobe .7s cubic-bezier(.2,.8,.2,1) backwards}
    .hero-copy>.hero-sticker-top{animation-name:lel-carimbo}
    .hero-copy>.hero-title{animation:lel-pincel 1s .15s ease-out backwards}
    .hero-copy>.hero-lead{animation-delay:.45s}
    .hero-copy>.hero-ctas{animation-delay:.6s}
    .hero-copy>.hero-tags{animation-delay:.75s}
    .hero-poster-box{animation:lel-cola .9s .2s cubic-bezier(.2,1.3,.4,1) backwards}
    .hero-seal{animation:lel-carimbo .5s 1s backwards,lel-balanca 3.5s 2s ease-in-out infinite}

    /* elementos que aparecem ao rolar */
    .lel-oculto{opacity:0}
    .lel-entra{transition:none!important;
      animation:var(--anim) .65s var(--atraso) cubic-bezier(.2,.9,.3,1.2) backwards}

    /* respostas ao toque e clique */
    .booking-step:not([hidden]){animation:lel-passo .35s ease backwards}
    .ticket-card{animation:lel-imprime 1s .15s ease-out backwards}
    .mobile-menu:not([hidden]){animation:lel-menu .25s ease}
    .toast:not([hidden]){animation:lel-menu .3s ease}
    .modal-backdrop:not([hidden]){animation:lel-some .2s}
    .modal-backdrop:not([hidden]) .modal-dialog{animation:lel-cola .4s cubic-bezier(.2,1.3,.4,1)}
    .cal-day[aria-pressed="true"],.slot-btn[aria-pressed="true"],
    .choice-btn[aria-pressed="true"]{animation:lel-pop .3s ease}

    /* zoom nas fotos ao passar o mouse */
    @media (hover:hover){
      .service-media img,.zine-art img{transition:scale .45s ease}
      .service-card:hover img,.zine-card:hover img{scale:1.07}
    }
  }`;

  var estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  function entrar(el, n, anim) {
    el.style.setProperty("--anim", anim);
    el.style.setProperty("--atraso", Math.min(n, 5) * 90 + "ms");
    el.style.setProperty("--giro", el.offsetWidth > 500 ? "0deg" : (n % 2 ? "2.5deg" : "-2.5deg"));
    el.classList.remove("lel-oculto");
    el.classList.add("lel-entra");
    el.addEventListener("animationend", function fim(e) {
      if (e.target !== el) return;
      el.classList.remove("lel-entra");
      el.removeEventListener("animationend", fim);
    });
  }

  function iniciar() {
    var topo = document.querySelector(".site-header");
    var esperando = false;
    function medir() {
      var max = document.documentElement.scrollHeight - innerHeight;
      topo.style.setProperty("--scroll", max > 0 ? Math.min(scrollY / max, 1) : 0);
      esperando = false;
    }
    addEventListener("scroll", function () {
      if (!esperando) { esperando = true; requestAnimationFrame(medir); }
    }, { passive: true });
    medir();

    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    var tipos = new Map();
    var observador = new IntersectionObserver(function (itens) {
      var n = 0;
      itens.forEach(function (item) {
        if (!item.isIntersecting) return;
        observador.unobserve(item.target);
        entrar(item.target, n++, tipos.get(item.target));
      });
    }, { rootMargin: "0px 0px -40px 0px" });

    [
      [".section-kicker", "lel-carimbo"],
      [".section-title", "lel-pincel"],
      [".artist-box, .about-text > p, .about-stats > *, .about-text > a, .booking-header p, .stepper, .wizard-panel, .service-card, .service-note, .zine-card, #reviews-container > *, .faq-item, .info-card, .footer-grid > *", "lel-cola"]
    ].forEach(function (grupo) {
      document.querySelectorAll(grupo[0]).forEach(function (el) {
        tipos.set(el, grupo[1]);
        el.classList.add("lel-oculto");
        observador.observe(el);
      });
    });

    /* anima os cards de novo ao trocar o filtro */
    document.getElementById("service-filters").addEventListener("click", function (e) {
      if (!e.target.closest("button")) return;
      document.querySelectorAll("#services-grid .service-card").forEach(function (card, i) {
        entrar(card, i, "lel-cola");
      });
    });
  }

  /* espera o site montar os cards antes de animar */
  function agendar() { setTimeout(iniciar, 0); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", agendar);
  else agendar();
})();
