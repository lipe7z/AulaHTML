/**
 * Recomeço - Treinamento para Habilitadas
 * Aplicação Landing Page em React 18 + JavaScript Puro
 * Localização: Itaim Paulista, São Paulo - SP
 */
(function () {
  'use strict';

  const h = React.createElement;
  const { useState, useEffect, useCallback } = React;

  // ==========================================================================
  // Constantes e Links Oficiais Obrigatórios
  // ==========================================================================

  const LINKS = {
    whatsapp:
      'https://wa.me/5511994295354?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20treinamento%20para%20habilitadas%20no%20Itaim%20Paulista.',
    instagram: 'https://www.instagram.com/recomeco_habilitadas',
  };

  const IMAGES = {
    hero: 'https://images.unsplash.com/photo-1749183778740-960ad6364bb4?auto=format&fit=crop&w=960&q=85',
    heroFallback:
      'https://images.unsplash.com/photo-1527877083249-88d406b6ac27?auto=format&fit=crop&w=960&q=85',
    safety:
      'https://images.unsplash.com/photo-1638929224926-1eafe2f277e4?auto=format&fit=crop&w=960&q=85',
    safetyFallback:
      'https://images.unsplash.com/photo-1578041262130-633307b3bfd6?auto=format&fit=crop&w=960&q=85',
  };

  const NAV_ITEMS = [
    { id: 'inicio', label: 'Início', href: '#inicio' },
    { id: 'para-quem-e', label: 'Para quem é', href: '#para-quem-e' },
    { id: 'como-funciona', label: 'Como Funciona', href: '#como-funciona' },
    { id: 'seguranca', label: 'Segurança', href: '#seguranca' },
    { id: 'contato', label: 'Contato', href: '#contato' },
  ];

  const EMPATHY_SITUATIONS = [
    {
      id: 'cnh-guardada',
      icon: 'license',
      title: 'Tirou a CNH há anos, mas nunca mais pegou no volante.',
      description:
        'A carteira está na bolsa, mas a falta de prática foi aumentando a insegurança. Aqui você retoma do zero, sem vergonha e sem pressa.',
      reassurance:
        'Mesmo que faça 5, 10 ou 15 anos sem dirigir, seu aprendizado volta rápido com a orientação certa.',
    },
    {
      id: 'ansiedade-transito',
      icon: 'pulse',
      title: 'Sente ansiedade ao enfrentar o trânsito intenso.',
      description:
        'Avenidas movimentadas da Zona Leste, buzinas e mudanças de faixa geram tensão antes mesmo de girar a chave.',
      reassurance:
        'Trabalhamos o controle emocional antes de entrar no fluxo intenso, respeitando cada limite seu.',
    },
    {
      id: 'baliza-ladeira',
      icon: 'slope',
      title: 'Tem medo de baliza, ladeiras ou de deixar o carro morrer no farol.',
      description:
        'O receio de não achar o ponto da embreagem ou travar na vaga faz você evitar sair de carro.',
      reassurance:
        'Você treina técnicas simples e práticas de embreagem, ladeira e baliza até fazer tudo no automático.',
    },
    {
      id: 'estresse-familiares',
      icon: 'heart',
      title: 'Já passou por estresse ou falta de paciência ao tentar praticar com familiares.',
      description:
        'Aprender com marido, pai ou conhecidos muitas vezes vira cobrança, grito ou trauma que só aumenta o bloqueio.',
      reassurance:
        'Na Recomeço você tem instrução profissional, acolhedora e paciente — zero críticas, 100% incentivo.',
    },
  ];

  const SAFETY_PILLARS = [
    {
      icon: 'shield',
      title: 'Carros adaptados com duplo comando',
      description:
        'Todos os veículos da escola contam com pedais auxiliares de freio e embreagem para a instrutora ou instrutor intervir com suavidade e precisão sempre que necessário.',
    },
    {
      icon: 'car',
      title: 'Zero preocupação com o seu carro próprio',
      description:
        'Nos primeiros passos, você não precisa se preocupar com desgaste, manutenção, combustível ou qualquer risco ao veículo da sua família.',
    },
    {
      icon: 'spark',
      title: 'Ambiente controlado para ganhar reflexo e segurança',
      description:
        'Sem o peso de cuidar do carro próprio, sua mente fica 100% livre para perder o medo, treinar reflexos e construir memória muscular antes de assumir seu próprio volante.',
    },
  ];

  const METHOD_STEPS = [
    {
      number: '01',
      tag: 'Etapa 1',
      title: 'Acolhimento e Diagnóstico',
      description:
        'Conversa sem pressão para ouvir sua história, entender seus bloqueios, traumas passados e definir seus objetivos reais ao volante.',
      outcome: 'Plano de aulas personalizado para o seu momento',
    },
    {
      number: '02',
      tag: 'Etapa 2',
      title: 'Domínio Técnico no Carro da Escola',
      description:
        'Retomada tranquila dos comandos, ponto da embreagem, controle em ladeiras e baliza passo a passo em ruas calmas do bairro, com duplo comando.',
      outcome: 'Reflexos naturais e confiança nas manobras',
    },
    {
      number: '03',
      tag: 'Etapa 3',
      title: 'Autonomia no Trânsito Real',
      description:
        'Evolução gradual para avenidas, rotatórias, retornos e trajetos do seu dia a dia no Itaim Paulista e arredores até você dirigir com total segurança.',
      outcome: 'Liberdade para ir e vir no seu dia a dia',
    },
  ];

  // ==========================================================================
  // Ícones Vetoriais (SVG Puro)
  // ==========================================================================

  function Icon({ name, size = 22, className = '' }) {
    const commonProps = {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className,
      'aria-hidden': 'true',
    };

    switch (name) {
      case 'whatsapp':
        return h(
          'svg',
          {
            width: size,
            height: size,
            viewBox: '0 0 24 24',
            fill: 'currentColor',
            className,
            'aria-hidden': 'true',
          },
          h('path', {
            d: 'M12.03 2C6.5 2 2.02 6.48 2.02 12c0 1.88.52 3.71 1.5 5.3L2 22l4.84-1.48A9.96 9.96 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.35-2.02 1.43-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.18 1.42z',
          })
        );
      case 'instagram':
        return h(
          'svg',
          commonProps,
          h('rect', { x: 2, y: 2, width: 20, height: 20, rx: 5, ry: 5 }),
          h('path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }),
          h('line', { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 })
        );
      case 'pin':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
          h('circle', { cx: 12, cy: 10, r: 3 })
        );
      case 'car':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2' }),
          h('circle', { cx: 6.5, cy: 16.5, r: 2.5 }),
          h('circle', { cx: 16.5, cy: 16.5, r: 2.5 })
        );
      case 'shield':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }),
          h('path', { d: 'm9 12 2 2 4-4' })
        );
      case 'heart':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' })
        );
      case 'check':
        return h(
          'svg',
          commonProps,
          h('polyline', { points: '20 6 9 17 4 12' })
        );
      case 'license':
        return h(
          'svg',
          commonProps,
          h('rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }),
          h('circle', { cx: 8, cy: 12, r: 2 }),
          h('path', { d: 'M14 10h4M14 14h4' })
        );
      case 'pulse':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M22 12h-4l-3 9L9 3l-3 9H2' })
        );
      case 'slope':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'M3 19h18M4 16l15-7' }),
          h('circle', { cx: 11, cy: 12.5, r: 1.5 })
        );
      case 'spark':
        return h(
          'svg',
          commonProps,
          h('path', { d: 'm12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z' })
        );
      case 'arrow-right':
        return h(
          'svg',
          commonProps,
          h('line', { x1: 5, y1: 12, x2: 19, y2: 12 }),
          h('polyline', { points: '12 5 19 12 12 19' })
        );
      case 'close':
        return h(
          'svg',
          commonProps,
          h('line', { x1: 18, y1: 6, x2: 6, y2: 18 }),
          h('line', { x1: 6, y1: 6, x2: 18, y2: 18 })
        );
      default:
        return null;
    }
  }

  /**
   * Logo Oficial Recomeço em SVG Vetorial
   * Baseada nas cores #D1006E (magenta), #7E0B48 (contorno bordô) e #FBE8F3 (fundo pastel)
   */
  function RecomecoLogo({ href = '#inicio' }) {
    return h(
      'a',
      { href, className: 'brand-logo', 'aria-label': 'Recomeço - Treinamento para Habilitadas' },
      h(
        'span',
        { className: 'brand-logo-emblem', 'aria-hidden': 'true' },
        h(
          'svg',
          { width: 32, height: 32, viewBox: '0 0 48 48', fill: 'none' },
          // Ondas fluidas da marca
          h('path', {
            d: 'M4 34C12 28 21 38 30 33C36 30 40 27 44 29',
            stroke: '#D1006E',
            strokeWidth: 3.2,
            strokeLinecap: 'round',
          }),
          // Silhueta acolhedora de mulher + volante
          h('circle', {
            cx: 24,
            cy: 15,
            r: 5.5,
            fill: '#D1006E',
            stroke: '#7E0B48',
            strokeWidth: 1.8,
          }),
          h('path', {
            d: 'M14 29C14 23.8 18.5 20.5 24 20.5C29.5 20.5 34 23.8 34 29',
            stroke: '#7E0B48',
            strokeWidth: 2.2,
            strokeLinecap: 'round',
          }),
          // Volante estilizado
          h('circle', {
            cx: 24,
            cy: 31,
            r: 8.5,
            fill: '#FBE8F3',
            stroke: '#D1006E',
            strokeWidth: 2.6,
          }),
          h('circle', {
            cx: 24,
            cy: 31,
            r: 8.5,
            stroke: '#7E0B48',
            strokeWidth: 1,
            strokeOpacity: 0.75,
          }),
          h('path', {
            d: 'M16.5 31H31.5M24 31V39',
            stroke: '#7E0B48',
            strokeWidth: 2,
            strokeLinecap: 'round',
          })
        )
      ),
      h(
        'span',
        { className: 'brand-logo-text' },
        h('span', { className: 'brand-logo-title' }, 'RECOMEÇO'),
        h('span', { className: 'brand-logo-subtitle' }, 'Treinamento para Habilitadas')
      )
    );
  }

  // ==========================================================================
  // Hooks com Intersection Observer e Scroll em JavaScript Puro
  // ==========================================================================

  /**
   * Observa todos os elementos com [data-reveal] usando IntersectionObserver
   * e aplica a classe .is-visible para disparar animações fade-up / slide-in.
   */
  function useRevealOnScroll() {
    useEffect(function () {
      const elements = Array.prototype.slice.call(
        document.querySelectorAll('[data-reveal]')
      );

      if (!elements.length) return undefined;

      if (!('IntersectionObserver' in window)) {
        elements.forEach(function (el) {
          el.classList.add('is-visible');
        });
        return undefined;
      }

      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: '0px 0px -20px 0px',
        }
      );

      elements.forEach(function (el) {
        observer.observe(el);
      });

      return function () {
        observer.disconnect();
      };
    }, []);
  }

  /**
   * Detecta a seção ativa durante a rolagem e estado do cabeçalho fixo.
   */
  function useNavigationState() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('inicio');

    useEffect(function () {
      function handleScroll() {
        setIsScrolled(window.scrollY > 14);
      }

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });

      let sectionObserver = null;
      if ('IntersectionObserver' in window) {
        sectionObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting && entry.target.id) {
                setActiveSection(entry.target.id);
              }
            });
          },
          {
            threshold: 0.28,
            rootMargin: '-18% 0px -45% 0px',
          }
        );

        NAV_ITEMS.forEach(function (item) {
          const sectionEl = document.getElementById(item.id);
          if (sectionEl) sectionObserver.observe(sectionEl);
        });
      }

      return function () {
        window.removeEventListener('scroll', handleScroll);
        if (sectionObserver) sectionObserver.disconnect();
      };
    }, []);

    return { isScrolled, activeSection };
  }

  // ==========================================================================
  // Componentes da Landing Page
  // ==========================================================================

  function Header({ isScrolled, activeSection, isDrawerOpen, onToggleDrawer }) {
    return h(
      'header',
      { className: 'site-header' + (isScrolled ? ' is-scrolled' : '') },
      h(
        'div',
        { className: 'container header-inner' },
        h(RecomecoLogo, { href: '#inicio' }),
        h(
          'nav',
          { className: 'desktop-nav', 'aria-label': 'Navegação principal' },
          NAV_ITEMS.map(function (item) {
            return h(
              'a',
              {
                key: item.id,
                href: item.href,
                className:
                  'nav-link' + (activeSection === item.id ? ' is-active' : ''),
              },
              item.label
            );
          })
        ),
        h(
          'div',
          { className: 'header-actions' },
          h(
            'a',
            {
              href: LINKS.whatsapp,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-primary btn-sm',
            },
            h(Icon, { name: 'whatsapp', size: 18 }),
            h('span', null, 'Agendar aula')
          )
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'hamburger-btn' + (isDrawerOpen ? ' is-open' : ''),
            onClick: onToggleDrawer,
            'aria-label': isDrawerOpen ? 'Fechar menu' : 'Abrir menu de navegação',
            'aria-expanded': String(isDrawerOpen),
            'aria-controls': 'mobile-drawer',
          },
          h(
            'span',
            { className: 'hamburger-box', 'aria-hidden': 'true' },
            h('span', { className: 'hamburger-line' }),
            h('span', { className: 'hamburger-line' }),
            h('span', { className: 'hamburger-line' })
          )
        )
      )
    );
  }

  function MobileDrawer({ isOpen, activeSection, onClose }) {
    useEffect(
      function () {
        if (isOpen) {
          document.body.classList.add('drawer-open');
        } else {
          document.body.classList.remove('drawer-open');
        }

        function handleKeyDown(event) {
          if (event.key === 'Escape' && isOpen) {
            onClose();
          }
        }

        window.addEventListener('keydown', handleKeyDown);
        return function () {
          document.body.classList.remove('drawer-open');
          window.removeEventListener('keydown', handleKeyDown);
        };
      },
      [isOpen, onClose]
    );

    return h(
      React.Fragment,
      null,
      h('div', {
        className: 'drawer-backdrop' + (isOpen ? ' is-open' : ''),
        onClick: onClose,
        'aria-hidden': 'true',
      }),
      h(
        'aside',
        {
          id: 'mobile-drawer',
          className: 'mobile-drawer' + (isOpen ? ' is-open' : ''),
          'aria-label': 'Menu mobile',
          'aria-hidden': String(!isOpen),
        },
        h(
          'div',
          null,
          h(
            'div',
            { className: 'drawer-top' },
            h(RecomecoLogo, { href: '#inicio' }),
            h(
              'button',
              {
                type: 'button',
                className: 'drawer-close-btn',
                onClick: onClose,
                'aria-label': 'Fechar menu lateral',
              },
              h(Icon, { name: 'close', size: 20 })
            )
          ),
          h(
            'nav',
            { className: 'drawer-nav', 'aria-label': 'Links de navegação mobile' },
            NAV_ITEMS.map(function (item) {
              return h(
                'a',
                {
                  key: item.id,
                  href: item.href,
                  onClick: onClose,
                  className:
                    'drawer-link' +
                    (activeSection === item.id ? ' is-active' : ''),
                },
                h('span', null, item.label),
                h(Icon, { name: 'arrow-right', size: 17 })
              );
            })
          )
        ),
        h(
          'div',
          { className: 'drawer-footer' },
          h(
            'p',
            { className: 'drawer-location' },
            'Atendimento no Itaim Paulista e região • São Paulo - SP'
          ),
          h(
            'a',
            {
              href: LINKS.whatsapp,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-primary',
              onClick: onClose,
            },
            h(Icon, { name: 'whatsapp', size: 19 }),
            h('span', null, 'Agendar pelo WhatsApp')
          ),
          h(
            'a',
            {
              href: LINKS.instagram,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-secondary',
              onClick: onClose,
            },
            h(Icon, { name: 'instagram', size: 19 }),
            h('span', null, '@recomeco_habilitadas')
          )
        )
      )
    );
  }

  function HeroSection() {
    const [imgSrc, setImgSrc] = useState(IMAGES.hero);

    return h(
      'section',
      { id: 'inicio', className: 'hero-section' },
      // Ondas sutis decorativas remetendo à logo Recomeço
      h(
        'svg',
        {
          className: 'hero-bg-waves',
          viewBox: '0 0 1440 600',
          preserveAspectRatio: 'none',
          'aria-hidden': 'true',
        },
        h('path', {
          d: 'M-40 430C220 340 460 520 790 420C1080 330 1260 220 1480 280',
          stroke: '#D1006E',
          strokeOpacity: '0.1',
          strokeWidth: '3',
          fill: 'none',
        }),
        h('path', {
          d: 'M-40 470C260 390 500 560 830 460C1120 370 1280 265 1480 320',
          stroke: '#7E0B48',
          strokeOpacity: '0.07',
          strokeWidth: '2',
          fill: 'none',
        })
      ),
      h(
        'div',
        { className: 'container hero-grid' },
        // Coluna Esquerda: Copywriting Persuasivo e Regionalizado
        h(
          'div',
          { className: 'hero-copy', 'data-reveal': 'slide-left' },
          h(
            'div',
            { className: 'hero-badge' },
            h('span', { className: 'hero-badge-dot', 'aria-hidden': 'true' }),
            h(Icon, { name: 'pin', size: 15 }),
            h('span', null, 'Atendimento no Itaim Paulista e região • São Paulo - SP')
          ),
          h(
            'h1',
            { className: 'hero-title' },
            'Você já tem a CNH. Agora, conquiste a ',
            h('span', { className: 'hero-title-accent' }, 'liberdade de dirigir sem medo.')
          ),
          h(
            'p',
            { className: 'hero-subtitle' },
            'A insegurança no trânsito intenso da Zona Leste ou traumas de tentativas passadas não definem a sua capacidade. Na Recomeço, cada aula é acolhedora, planejada no seu ritmo e com total segurança para você finalmente assumir o volante com tranquilidade.'
          ),
          h(
            'div',
            { className: 'hero-ctas' },
            h(
              'a',
              {
                href: LINKS.whatsapp,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn-primary',
              },
              h(Icon, { name: 'whatsapp', size: 20 }),
              h('span', null, 'Agendar minha aula pelo WhatsApp')
            ),
            h(
              'a',
              {
                href: LINKS.instagram,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'btn btn-secondary',
              },
              h(Icon, { name: 'instagram', size: 19 }),
              h('span', null, 'Conheça nossa Rede Social')
            )
          ),
          h(
            'div',
            { className: 'hero-trust-strip' },
            h(
              'span',
              { className: 'hero-trust-item' },
              h(Icon, { name: 'check', size: 16 }),
              'Acolhimento sem pressão'
            ),
            h(
              'span',
              { className: 'hero-trust-item' },
              h(Icon, { name: 'check', size: 16 }),
              'Foco em trajetos reais da Zona Leste'
            ),
            h(
              'span',
              { className: 'hero-trust-item' },
              h(Icon, { name: 'check', size: 16 }),
              '100% para mulheres habilitadas'
            )
          )
        ),
        // Coluna Direita: Foto Real + Cards Flutuantes
        h(
          'div',
          { className: 'hero-visual', 'data-reveal': 'slide-right', 'data-delay': '1' },
          h(
            'div',
            { className: 'hero-photo-frame' },
            h('img', {
              src: imgSrc,
              alt: 'Mulher confiante e sorrindo ao volante durante treinamento prático de direção',
              className: 'hero-photo-img',
              loading: 'eager',
              onError: function () {
                if (imgSrc !== IMAGES.heroFallback) {
                  setImgSrc(IMAGES.heroFallback);
                }
              },
            })
          ),
          h(
            'div',
            { className: 'hero-floating-cards' },
            h(
              'div',
              { className: 'floating-card floating-card-1' },
              h(
                'span',
                { className: 'floating-card-icon' },
                h(Icon, { name: 'car', size: 20 })
              ),
              h(
                'div',
                { className: 'floating-card-content' },
                h('strong', null, '100% no carro da escola'),
                h('span', null, 'Sem risco ao seu próprio veículo')
              )
            ),
            h(
              'div',
              { className: 'floating-card floating-card-2' },
              h(
                'span',
                { className: 'floating-card-icon' },
                h(Icon, { name: 'shield', size: 20 })
              ),
              h(
                'div',
                { className: 'floating-card-content' },
                h('strong', null, 'Duplo comando'),
                h('span', null, 'Freio e embreagem auxiliares')
              )
            ),
            h(
              'div',
              { className: 'floating-card floating-card-3' },
              h(
                'span',
                { className: 'floating-card-icon' },
                h(Icon, { name: 'heart', size: 20 })
              ),
              h(
                'div',
                { className: 'floating-card-content' },
                h('strong', null, 'No seu ritmo, sem julgamentos'),
                h('span', null, 'Instrução paciente e humana')
              )
            )
          )
        )
      )
    );
  }

  function EmpathySection() {
    const [selectedIds, setSelectedIds] = useState(['cnh-guardada']);

    const toggleSituation = useCallback(function (id) {
      setSelectedIds(function (prev) {
        if (prev.indexOf(id) !== -1) {
          return prev.filter(function (item) {
            return item !== id;
          });
        }
        return prev.concat(id);
      });
    }, []);

    const lastSelected =
      selectedIds.length > 0
        ? EMPATHY_SITUATIONS.find(function (item) {
            return item.id === selectedIds[selectedIds.length - 1];
          })
        : null;

    const feedbackHeadline =
      selectedIds.length > 0
        ? 'Você não está sozinha nisso (' +
          selectedIds.length +
          (selectedIds.length === 1
            ? ' situação identificada):'
            : ' situações identificadas):')
        : 'Qualquer que seja a sua insegurança hoje, há um caminho seguro:';

    const feedbackCopy = lastSelected
      ? lastSelected.reassurance
      : 'Selecione uma ou mais situações acima ou fale direto com a nossa equipe para dar o primeiro passo no seu tempo.';

    return h(
      'section',
      { id: 'para-quem-e', className: 'section section-white' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header', 'data-reveal': 'fade-up' },
          h(
            'span',
            { className: 'section-eyebrow' },
            h(Icon, { name: 'heart', size: 15 }),
            'Para quem é a Recomeço'
          ),
          h(
            'h2',
            { className: 'section-title' },
            'Você se identifica com alguma dessas ',
            h('span', { className: 'highlight' }, 'situações?')
          ),
          h(
            'p',
            { className: 'section-subtitle' },
            'Ter a CNH na mão e ainda travar na hora de dirigir é muito mais comum do que você imagina. Toque nos cards abaixo para marcar o que você sente hoje:'
          )
        ),
        h(
          'div',
          { className: 'empathy-grid' },
          EMPATHY_SITUATIONS.map(function (situation, index) {
            const isSelected = selectedIds.indexOf(situation.id) !== -1;
            return h(
              'button',
              {
                key: situation.id,
                type: 'button',
                onClick: function () {
                  toggleSituation(situation.id);
                },
                className:
                  'empathy-card' + (isSelected ? ' is-selected' : ''),
                'aria-pressed': String(isSelected),
                'data-reveal': 'fade-up',
                'data-delay': String((index % 4) + 1),
              },
              h(
                'div',
                { className: 'empathy-card-top' },
                h(
                  'span',
                  { className: 'empathy-icon' },
                  h(Icon, { name: situation.icon, size: 24 })
                ),
                h(
                  'span',
                  { className: 'empathy-check' },
                  isSelected ? h(Icon, { name: 'check', size: 14 }) : null,
                  isSelected ? 'Me identifico' : 'Selecionar'
                )
              ),
              h('h3', null, situation.title),
              h('p', null, situation.description)
            );
          })
        ),
        h(
          'div',
          {
            className: 'empathy-feedback-bar',
            'data-reveal': 'fade-up',
            'aria-live': 'polite',
          },
          h(
            'div',
            { className: 'empathy-feedback-text' },
            h('strong', null, feedbackHeadline),
            h('p', null, feedbackCopy)
          ),
          h(
            'a',
            {
              href: LINKS.whatsapp,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-primary btn-sm',
            },
            h(Icon, { name: 'whatsapp', size: 18 }),
            h('span', null, 'Quero superar isso agora')
          )
        )
      )
    );
  }

  function SafetySection() {
    const [imgSrc, setImgSrc] = useState(IMAGES.safety);

    return h(
      'section',
      { id: 'seguranca', className: 'section section-pastel-rich' },
      h(
        'div',
        { className: 'container safety-layout' },
        // Visual da Frota & Segurança
        h(
          'div',
          { className: 'safety-visual', 'data-reveal': 'slide-left' },
          h(
            'div',
            { className: 'safety-photo-card' },
            h('img', {
              src: imgSrc,
              alt: 'Aluna habilitada segurando o volante com postura calma durante treino prático seguro',
              loading: 'lazy',
              onError: function () {
                if (imgSrc !== IMAGES.safetyFallback) {
                  setImgSrc(IMAGES.safetyFallback);
                }
              },
            })
          ),
          h(
            'div',
            { className: 'safety-badge-overlay' },
            h(
              'span',
              { className: 'safety-badge-icon' },
              h(Icon, { name: 'shield', size: 22 })
            ),
            h(
              'div',
              null,
              h('strong', null, 'Proteção real em cada quilômetro'),
              h(
                'span',
                null,
                'Veículo revisado, higienizado e equipado com duplo comando certificado.'
              )
            )
          )
        ),
        // Conteúdo Explicativo
        h(
          'div',
          { className: 'safety-content', 'data-reveal': 'slide-right', 'data-delay': '1' },
          h(
            'div',
            { className: 'section-header-left' },
            h(
              'span',
              { className: 'section-eyebrow' },
              h(Icon, { name: 'shield', size: 15 }),
              'Segurança em Primeiro Lugar'
            ),
            h(
              'h2',
              { className: 'section-title' },
              'Treinamento ',
              h('span', { className: 'highlight' }, 'Exclusivo no Carro da Escola')
            ),
            h(
              'p',
              { className: 'section-subtitle' },
              'Para que você se sinta protegida desde o primeiro minuto, nossas aulas acontecem exclusivamente nos veículos da Recomeço — preparados especialmente para quem está retomando a direção.'
            )
          ),
          h(
            'div',
            { className: 'safety-pillars' },
            SAFETY_PILLARS.map(function (pillar, index) {
              return h(
                'article',
                {
                  key: pillar.title,
                  className: 'safety-pillar',
                  'data-reveal': 'fade-up',
                  'data-delay': String(index + 1),
                },
                h(
                  'span',
                  { className: 'safety-pillar-icon' },
                  h(Icon, { name: pillar.icon, size: 21 })
                ),
                h(
                  'div',
                  null,
                  h('h3', null, pillar.title),
                  h('p', null, pillar.description)
                )
              );
            })
          ),
          h(
            'a',
            {
              href: LINKS.whatsapp,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'btn btn-primary',
            },
            h(Icon, { name: 'whatsapp', size: 19 }),
            h('span', null, 'Tirar dúvidas sobre o carro no WhatsApp')
          )
        )
      )
    );
  }

  function MethodSection() {
    const [activeStep, setActiveStep] = useState(0);

    return h(
      'section',
      { id: 'como-funciona', className: 'section section-white' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'section-header', 'data-reveal': 'fade-up' },
          h(
            'span',
            { className: 'section-eyebrow' },
            h(Icon, { name: 'spark', size: 15 }),
            'Passo a passo comprovado'
          ),
          h(
            'h2',
            { className: 'section-title' },
            'Como funciona o ',
            h('span', { className: 'highlight' }, 'Método Recomeço')
          ),
          h(
            'p',
            { className: 'section-subtitle' },
            'Sem pular etapas e sem sustos. Uma evolução gradual para você sair das ruas tranquilas até dirigir pelos seus próprios caminhos no Itaim Paulista.'
          )
        ),
        h(
          'div',
          { className: 'method-timeline' },
          METHOD_STEPS.map(function (step, index) {
            const isActive = activeStep === index;
            return h(
              'article',
              {
                key: step.number,
                className: 'method-step' + (isActive ? ' is-active' : ''),
                onMouseEnter: function () {
                  setActiveStep(index);
                },
                onClick: function () {
                  setActiveStep(index);
                },
                'data-reveal': 'fade-up',
                'data-delay': String(index + 1),
              },
              h(
                'div',
                { className: 'method-step-header' },
                h('span', { className: 'method-step-number' }, step.number),
                h('span', { className: 'method-step-tag' }, step.tag)
              ),
              h('h3', null, step.title),
              h('p', null, step.description),
              h(
                'div',
                { className: 'method-step-outcome' },
                h(Icon, { name: 'check', size: 16 }),
                h('span', null, step.outcome)
              )
            );
          })
        )
      )
    );
  }

  function FinalCtaSection() {
    return h(
      'section',
      { id: 'contato', className: 'final-cta-section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'final-cta-card', 'data-reveal': 'fade-up' },
          h(
            'div',
            { className: 'final-cta-content' },
            h(
              'div',
              { className: 'final-location-pill' },
              h(Icon, { name: 'pin', size: 16 }),
              h('span', null, 'Itaim Paulista — São Paulo, SP')
            ),
            h(
              'h2',
              { className: 'final-cta-title' },
              'Pronta para dar o primeiro passo hoje?'
            ),
            h(
              'p',
              { className: 'final-cta-text' },
              'Chega de deixar sua CNH guardada ou depender de terceiros para seus compromissos. Envie uma mensagem agora e converse com quem entende o seu momento com respeito e carinho.'
            ),
            h(
              'div',
              { className: 'final-region-box' },
              h('strong', null, 'Atendimento no Itaim Paulista - São Paulo, SP'),
              h(
                'span',
                null,
                'Aulas práticas personalizadas na região do Itaim Paulista e arredores da Zona Leste.'
              )
            ),
            h(
              'div',
              { className: 'final-cta-buttons' },
              h(
                'a',
                {
                  href: LINKS.whatsapp,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-white',
                },
                h(Icon, { name: 'whatsapp', size: 20 }),
                h('span', null, 'Agendar minha aula pelo WhatsApp')
              ),
              h(
                'a',
                {
                  href: LINKS.instagram,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'btn btn-outline-white',
                },
                h(Icon, { name: 'instagram', size: 19 }),
                h('span', null, 'Seguir @recomeco_habilitadas')
              )
            )
          )
        )
      )
    );
  }

  function Footer() {
    const currentYear = new Date().getFullYear();

    return h(
      'footer',
      { className: 'site-footer' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'footer-grid' },
          h(
            'div',
            null,
            h(
              'div',
              { className: 'footer-brand-badge' },
              h(RecomecoLogo, { href: '#inicio' })
            ),
            h(
              'p',
              { className: 'footer-desc' },
              'Recomeço - Treinamento para Habilitadas. Metodologia humanizada, paciente e segura em carro adaptado com duplo comando.'
            ),
            h(
              'p',
              { className: 'footer-address' },
              h(Icon, { name: 'pin', size: 16 }),
              'Itaim Paulista, São Paulo - SP'
            )
          ),
          h(
            'div',
            { className: 'footer-col' },
            h('h4', null, 'Navegação Rápida'),
            h(
              'ul',
              { className: 'footer-links' },
              NAV_ITEMS.map(function (item) {
                return h(
                  'li',
                  { key: item.id },
                  h('a', { href: item.href }, item.label)
                );
              })
            )
          ),
          h(
            'div',
            { className: 'footer-col' },
            h('h4', null, 'Fale com a Recomeço'),
            h(
              'div',
              { className: 'footer-social-buttons' },
              h(
                'a',
                {
                  href: LINKS.whatsapp,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'footer-social-btn whatsapp',
                },
                h(Icon, { name: 'whatsapp', size: 19 }),
                h('span', null, 'WhatsApp (11) 99429-5354')
              ),
              h(
                'a',
                {
                  href: LINKS.instagram,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'footer-social-btn instagram',
                },
                h(Icon, { name: 'instagram', size: 19 }),
                h('span', null, 'Instagram @recomeco_habilitadas')
              )
            )
          )
        ),
        h(
          'div',
          { className: 'footer-bottom' },
          h(
            'p',
            null,
            '© ' +
              currentYear +
              ' Recomeço - Treinamento para Habilitadas. Todos os direitos reservados.'
          ),
          h('p', null, 'Itaim Paulista • São Paulo - SP')
        )
      )
    );
  }

  function FloatingWhatsApp() {
    return h(
      'div',
      { className: 'whatsapp-float-wrapper' },
      h(
        'span',
        { className: 'whatsapp-tooltip', role: 'tooltip' },
        'Fale conosco no WhatsApp'
      ),
      h(
        'a',
        {
          href: LINKS.whatsapp,
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'whatsapp-float-btn',
          'aria-label': 'Fale conosco no WhatsApp',
          title: 'Fale conosco no WhatsApp',
        },
        h(Icon, { name: 'whatsapp', size: 28 })
      )
    );
  }

  // ==========================================================================
  // Componente Raiz
  // ==========================================================================

  function App() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const { isScrolled, activeSection } = useNavigationState();

    useRevealOnScroll();

    const toggleDrawer = useCallback(function () {
      setIsDrawerOpen(function (prev) {
        return !prev;
      });
    }, []);

    const closeDrawer = useCallback(function () {
      setIsDrawerOpen(false);
    }, []);

    return h(
      React.Fragment,
      null,
      h(Header, {
        isScrolled,
        activeSection,
        isDrawerOpen,
        onToggleDrawer: toggleDrawer,
      }),
      h(MobileDrawer, {
        isOpen: isDrawerOpen,
        activeSection,
        onClose: closeDrawer,
      }),
      h(
        'main',
        null,
        h(HeroSection),
        h(EmpathySection),
        h(SafetySection),
        h(MethodSection),
        h(FinalCtaSection)
      ),
      h(Footer),
      h(FloatingWhatsApp)
    );
  }

  // ==========================================================================
  // Montagem da Aplicação
  // ==========================================================================

  function mountApp() {
    const rootElement = document.getElementById('root');
    if (!rootElement || typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
      return;
    }

    if (typeof ReactDOM.createRoot === 'function') {
      ReactDOM.createRoot(rootElement).render(h(App));
    } else {
      ReactDOM.render(h(App), rootElement);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountApp);
  } else {
    mountApp();
  }
})();
