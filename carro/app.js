import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { SITE_CONFIG } from './config.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================================================================
// 1. DOM Hydration from SITE_CONFIG
// ============================================================================
function hydratePage() {
  // Nav
  const navBrand = document.getElementById('nav-brand');
  const navLinks = document.getElementById('nav-links');
  const navCta = document.getElementById('nav-cta');
  navBrand.textContent = SITE_CONFIG.brand.name;
  navCta.textContent = SITE_CONFIG.navCta.label;
  navCta.href = SITE_CONFIG.navCta.href;

  SITE_CONFIG.navigation.forEach((item) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = item.href;
    a.textContent = item.label;
    a.dataset.navTarget = item.href.replace('#', '');
    li.appendChild(a);
    navLinks.appendChild(li);
  });

  // Hero
  document.getElementById('hero-wordmark').textContent = SITE_CONFIG.brand.name;
  document.getElementById('hero-meta-left').innerHTML =
    `${SITE_CONFIG.brand.atelierLabel}<br/>${SITE_CONFIG.brand.location}`;
  document.getElementById('hero-meta-right').innerHTML =
    `${SITE_CONFIG.brand.disciplinesLine1}<br/>${SITE_CONFIG.brand.disciplinesLine2}`;
  document.getElementById('hero-headline').textContent = SITE_CONFIG.hero.headline;
  document.getElementById('hero-scroll-text').textContent = SITE_CONFIG.hero.scrollHint;
  const heroCta = document.getElementById('hero-cta');
  heroCta.querySelector('span').textContent = SITE_CONFIG.hero.ctaLabel;
  heroCta.href = SITE_CONFIG.navCta.href;

  // Services
  const servicesContainer = document.getElementById('services-container');
  SITE_CONFIG.services.forEach((svc) => {
    const section = document.createElement('section');
    section.id = svc.id;
    section.className = `story-section service-section align-${svc.align}`;
    section.dataset.section = svc.id;

    const panel = document.createElement('div');
    panel.className = 'service-panel';

    const label = document.createElement('p');
    label.className = 'tech-label';
    label.textContent = `${svc.indexLabel} · ${svc.category}`;
    panel.appendChild(label);

    const h2 = document.createElement('h2');
    h2.className = 'service-title';
    h2.textContent = svc.title;
    panel.appendChild(h2);

    const desc = document.createElement('p');
    desc.className = 'service-desc';
    desc.textContent = svc.description;
    panel.appendChild(desc);

    if (svc.specs && svc.specs.length > 0) {
      const specsGrid = document.createElement('div');
      specsGrid.className = 'service-specs';
      svc.specs.forEach((sp) => {
        const item = document.createElement('div');
        item.innerHTML = `<span class="spec-value">${sp.value}</span><span class="spec-label">${sp.label}</span>`;
        specsGrid.appendChild(item);
      });
      panel.appendChild(specsGrid);
    }

    if (svc.hasColourSwatches) {
      const swatchesWrap = document.createElement('div');
      swatchesWrap.className = 'colour-swatches';
      swatchesWrap.setAttribute('role', 'group');
      swatchesWrap.setAttribute('aria-label', 'Wrap colour options');

      SITE_CONFIG.colours.forEach((col, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch-btn';
        btn.dataset.colourId = col.id;
        btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
        btn.innerHTML = `<span class="swatch-dot" style="background:${col.swatchCss}"></span><span>${col.label}</span>`;
        swatchesWrap.appendChild(btn);
      });
      panel.appendChild(swatchesWrap);
    }

    const price = document.createElement('p');
    price.className = 'service-price';
    price.innerHTML = `<span class="price-prefix">${svc.pricePrefix}</span><span class="price-amount">${svc.price}</span>`;
    panel.appendChild(price);

    section.appendChild(panel);
    servicesContainer.appendChild(section);
  });

  // Marquee (duplicated for seamless loop)
  const marqueeTrack = document.getElementById('marquee-track');
  const words = [...SITE_CONFIG.marqueeWords, ...SITE_CONFIG.marqueeWords, ...SITE_CONFIG.marqueeWords];
  words.forEach((w) => {
    const span = document.createElement('span');
    span.className = 'marquee-word';
    span.textContent = w;
    marqueeTrack.appendChild(span);

    const sq = document.createElement('span');
    sq.className = 'marquee-square';
    marqueeTrack.appendChild(sq);
  });

  // Booking & Packages
  document.getElementById('booking-title').textContent = SITE_CONFIG.booking.title;
  document.getElementById('booking-subtitle').textContent = SITE_CONFIG.booking.subtitle;
  document.getElementById('booking-cta-label').textContent = SITE_CONFIG.booking.ctaLabel;

  const pkgGrid = document.getElementById('pricing');
  SITE_CONFIG.packages.forEach((pkg) => {
    const card = document.createElement('article');
    card.className = 'package-card';
    card.innerHTML = `
      <div>
        <h3 class="package-name">${pkg.name}</h3>
        <p class="package-desc">${pkg.description}</p>
      </div>
      <div class="package-price-row">
        <span class="package-price">${pkg.price}</span>
        <span class="package-duration">${pkg.duration}</span>
      </div>
    `;
    pkgGrid.appendChild(card);
  });

  // Footer
  document.getElementById('footer-studio').textContent = SITE_CONFIG.footer.studioLine;
  document.getElementById('footer-attribution').textContent = SITE_CONFIG.footer.attribution;

  // Modal fields
  document.getElementById('booking-modal-title').textContent = SITE_CONFIG.booking.form.heading;
  document.getElementById('booking-modal-sub').textContent = SITE_CONFIG.booking.form.subheading;
  document.getElementById('booking-submit-btn').textContent = SITE_CONFIG.booking.form.submitLabel;

  const fieldsWrap = document.getElementById('booking-form-fields');
  SITE_CONFIG.booking.form.fields.forEach((f) => {
    const div = document.createElement('div');
    div.className = 'form-field';
    const label = document.createElement('label');
    label.setAttribute('for', `field-${f.id}`);
    label.textContent = f.label + (f.required ? ' *' : '');
    const input = document.createElement('input');
    input.id = `field-${f.id}`;
    input.name = f.id;
    input.type = f.type;
    if (f.placeholder) input.placeholder = f.placeholder;
    if (f.required) input.required = true;
    div.appendChild(label);
    div.appendChild(input);
    fieldsWrap.appendChild(div);
  });

  // Progress rail ticks
  const rail = document.getElementById('progress-rail');
  const sectionIds = ['hero', ...SITE_CONFIG.services.map((s) => s.id), 'booking'];
  sectionIds.forEach((id, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `progress-tick${i === 0 ? ' is-active' : ''}`;
    btn.setAttribute('aria-label', `Jump to ${id.replace('service-', '')}`);
    btn.dataset.target = id;
    btn.addEventListener('click', () => {
      document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
    rail.appendChild(btn);
  });
}

// ============================================================================
// 2. Booking Modal & Colour State
// ============================================================================
let activeColour = SITE_CONFIG.colours[0];
let colourClickWipe = 1.0; // Used when user clicks a new swatch while in section 04

function setupModal() {
  const modal = document.getElementById('booking-modal');
  const openBtn = document.getElementById('booking-open-btn');
  const closeBtn = document.getElementById('booking-close-btn');
  const cancelBtn = document.getElementById('booking-cancel-btn');
  const form = document.getElementById('booking-form');
  const statusEl = document.getElementById('booking-status');
  let lastTrigger = null;

  function openModal(triggerEl) {
    lastTrigger = triggerEl || openBtn;
    modal.hidden = false;
    statusEl.hidden = true;
    document.getElementById('field-name')?.focus();
  }

  function closeModal() {
    modal.hidden = true;
    lastTrigger?.focus();
  }

  openBtn.addEventListener('click', () => openModal(openBtn));
  closeBtn.addEventListener('click', closeModal);
  cancelBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('field-name').value.trim();
    const contact = document.getElementById('field-contact').value.trim();
    const vehicle = document.getElementById('field-vehicle').value.trim();
    const pkg = document.getElementById('booking-package').value;

    if (!name || !contact || !vehicle) {
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Please complete your name, contact details, and vehicle make & model.';
      statusEl.hidden = false;
      return;
    }

    statusEl.className = 'form-status is-success';
    statusEl.textContent =
      `Request recorded locally for ${name} (${vehicle} · ${pkg}). ` +
      `Note: This static studio preview has no live booking backend; no appointment has been transmitted.`;
    statusEl.hidden = false;
  });
}

// ============================================================================
// 3. Procedural Hexagonal LED Studio Environment + Three.js Scene
// ============================================================================
function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  // Soft charcoal-to-horizon studio dome
  const domeGeo = new THREE.SphereGeometry(40, 32, 24);
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: {},
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vPos;
      void main() {
        float h = normalize(vPos).y;
        vec3 nadir = vec3(0.02, 0.02, 0.025);
        vec3 horizon = vec3(0.18, 0.185, 0.21);
        vec3 zenith = vec3(0.035, 0.037, 0.045);
        vec3 col = mix(nadir, horizon, smoothstep(-0.25, 0.04, h));
        col = mix(col, zenith, smoothstep(0.04, 0.55, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  envScene.add(new THREE.Mesh(domeGeo, domeMat));

  // Crisp Hexagonal LED Ceiling Grid (produces signature honeycomb reflections)
  const hexGroup = new THREE.Group();
  const barMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 3.55, 3.45) });
  const radius = 1.45;
  const barGeo = new THREE.BoxGeometry(radius * 0.96, 0.06, 0.11);

  const hexCenters = [];
  for (let q = -3; q <= 3; q++) {
    for (let r = -2; r <= 2; r++) {
      const x = radius * 1.62 * q;
      const z = radius * 1.85 * (r + (q & 1) * 0.5);
      hexCenters.push([x, z]);
    }
  }

  hexCenters.forEach(([cx, cz]) => {
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(
        cx + Math.cos(angle) * (radius * 0.84),
        7.5,
        cz + Math.sin(angle) * (radius * 0.84)
      );
      bar.rotation.y = -angle + Math.PI / 2;
      hexGroup.add(bar);
    }
  });
  envScene.add(hexGroup);

  // Side softbox rim strips for clean fender/door definition
  const stripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.3) });
  const stripGeo = new THREE.PlaneGeometry(16, 1.1);

  const leftStrip = new THREE.Mesh(stripGeo, stripMat);
  leftStrip.position.set(-11, 2.4, 0);
  leftStrip.rotation.y = Math.PI / 2;
  envScene.add(leftStrip);

  const rightStrip = new THREE.Mesh(stripGeo, stripMat);
  rightStrip.position.set(11, 2.4, 0);
  rightStrip.rotation.y = -Math.PI / 2;
  envScene.add(rightStrip);

  const envRT = pmrem.fromScene(envScene, 0.018);
  pmrem.dispose();
  return envRT.texture;
}

function createWipePaintMaterial() {
  const initialAfter = SITE_CONFIG.services[0].materialTransition.after;
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialAfter.color),
    metalness: initialAfter.metalness,
    roughness: initialAfter.roughness,
    clearcoat: initialAfter.clearcoat,
    clearcoatRoughness: initialAfter.clearcoatRoughness,
    envMapIntensity: initialAfter.envMapIntensity,
  });

  mat.userData.wipeUniforms = {
    uWipePos: { value: 10.0 },
    uWipeColor: { value: new THREE.Color('#e8a85a') },
    uWipeStrength: { value: 0.0 },
    uColorA: { value: new THREE.Color(initialAfter.color) },
    uColorB: { value: new THREE.Color(initialAfter.color) },
    uMetalA: { value: initialAfter.metalness },
    uMetalB: { value: initialAfter.metalness },
    uRoughA: { value: initialAfter.roughness },
    uRoughB: { value: initialAfter.roughness },
    uClearA: { value: initialAfter.clearcoat },
    uClearB: { value: initialAfter.clearcoat },
  };

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, mat.userData.wipeUniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vWipeWorldPos;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vWipeWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vWipeWorldPos;
         uniform float uWipePos;
         uniform vec3 uWipeColor;
         uniform float uWipeStrength;
         uniform vec3 uColorA;
         uniform vec3 uColorB;
         uniform float uMetalA;
         uniform float uMetalB;
         uniform float uRoughA;
         uniform float uRoughB;
         uniform float uClearA;
         uniform float uClearB;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         float wipeMask = smoothstep(uWipePos - 0.18, uWipePos + 0.18, vWipeWorldPos.z);
         diffuseColor.rgb = mix(uColorB, uColorA, wipeMask);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         roughnessFactor = mix(uRoughB, uRoughA, wipeMask);`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
         metalnessFactor = mix(uMetalB, uMetalA, wipeMask);`
      )
      .replace(
        '#include <clearcoat_normal_fragment>',
        `#include <clearcoat_normal_fragment>
         clearcoat = mix(uClearB, uClearA, wipeMask);`
      )
      .replace(
        '#include <dithering_fragment>',
        `float scanBand = exp(-pow((vWipeWorldPos.z - uWipePos) * 9.5, 2.0)) * uWipeStrength;
         gl_FragColor.rgb += uWipeColor * scanBand;
         #include <dithering_fragment>`
      );
  };

  return mat;
}

function initStudio3D() {
  const canvas = document.getElementById('studio-canvas');
  const fallbackImg = document.getElementById('car-fallback-img');
  const loaderEl = document.getElementById('studio-loader');
  const loaderText = document.getElementById('studio-loader-text');

  function activateFallback(reason) {
    canvas.hidden = true;
    fallbackImg.hidden = false;
    loaderText.textContent = reason;
    setTimeout(() => loaderEl.classList.add('is-hidden'), 1800);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    activateFallback('Static studio view (WebGL unavailable)');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0c0c0f');
  scene.fog = new THREE.FogExp2('#141519', 0.055);

  const camera = new THREE.PerspectiveCamera(
    36,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  // Studio environment
  const envTex = buildStudioEnvironment(renderer);
  scene.environment = envTex;

  // Subtle key & rim lights
  const keyLight = new THREE.DirectionalLight('#f4f1ea', 1.4);
  keyLight.position.set(4, 7, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#b7c8e8', 0.85);
  rimLight.position.set(-5, 3, -6);
  scene.add(rimLight);

  // Reflective Floor
  const reflector = new Reflector(new THREE.CircleGeometry(18, 64), {
    clipBias: 0.003,
    textureWidth: Math.floor(window.innerWidth * Math.min(window.devicePixelRatio || 1, 1.5)),
    textureHeight: Math.floor(window.innerHeight * Math.min(window.devicePixelRatio || 1, 1.5)),
    color: 0x3a3a40,
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = 0;
  scene.add(reflector);

  // Dark radial floor overlay so reflection fades smoothly into near-black studio floor
  const floorOverlay = new THREE.Mesh(
    new THREE.CircleGeometry(18.2, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float alpha = mix(0.56, 1.0, smoothstep(0.18, 0.78, d));
          gl_FragColor = vec4(0.035, 0.035, 0.042, alpha);
        }
      `,
    })
  );
  floorOverlay.rotation.x = -Math.PI / 2;
  floorOverlay.position.y = 0.002;
  scene.add(floorOverlay);

  // Subtle Atmospheric Particles
  const particleCount = 160;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 14;
    pPositions[i * 3 + 1] = Math.random() * 4.2 + 0.2;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: '#f4f1ea',
    size: 0.025,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Car container + wipe paint material
  const carGroup = new THREE.Group();
  scene.add(carGroup);
  const paintMaterial = createWipePaintMaterial();

  const gltfLoader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath(SITE_CONFIG.assets.dracoDecoderPath);
  gltfLoader.setDRACOLoader(dracoLoader);

  gltfLoader.load(
    SITE_CONFIG.assets.modelUrl,
    (gltf) => {
      const car = gltf.scene;
      car.traverse((child) => {
        if (!child.isMesh) return;
        const name = (child.name || '').toLowerCase();
        const matName = (child.material?.name || '').toLowerCase();

        if (name.includes('badge') || name.includes('logo') || name.includes('emblem')) {
          child.visible = false;
          return;
        }

        if (matName.includes('body') || name === 'body' || name.includes('paint')) {
          child.material = paintMaterial;
        } else if (matName.includes('glass') || name.includes('glass')) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: '#101216',
            metalness: 0.05,
            roughness: 0.04,
            transmission: 0.45,
            transparent: true,
            opacity: 0.86,
            clearcoat: 1.0,
            envMapIntensity: 1.9,
          });
        } else if (matName.includes('wheel') || matName.includes('rim') || name.includes('rim')) {
          child.material = new THREE.MeshStandardMaterial({
            color: '#141418',
            metalness: 0.8,
            roughness: 0.28,
          });
        } else if (matName.includes('tire') || name.includes('tire')) {
          child.material = new THREE.MeshStandardMaterial({
            color: '#0e0e10',
            metalness: 0.05,
            roughness: 0.85,
          });
        }
      });

      // Center car on floor
      const box = new THREE.Box3().setFromObject(car);
      const center = box.getCenter(new THREE.Vector3());
      car.position.x -= center.x;
      car.position.z -= center.z;
      car.position.y -= box.min.y;
      carGroup.add(car);

      loaderEl.classList.add('is-hidden');
    },
    (xhr) => {
      if (xhr.total > 0) {
        const pct = Math.min(100, Math.round((xhr.loaded / xhr.total) * 100));
        loaderText.textContent = `Loading 3D studio… ${pct}%`;
      }
    },
    () => {
      activateFallback('Static studio view (3D asset unavailable)');
    }
  );

  // ============================================================================
  // 4. Deterministic Scroll Choreography & HUD
  // ============================================================================
  const hudPaint = document.getElementById('hud-paint');
  const hudCamera = document.getElementById('hud-camera');
  const navLinks = Array.from(document.querySelectorAll('.pill-links a'));
  const ticks = Array.from(document.querySelectorAll('.progress-tick'));

  const sections = [
    { id: 'hero', el: document.getElementById('hero'), cfg: SITE_CONFIG.hero.initialCamera },
    ...SITE_CONFIG.services.map((s) => ({
      id: s.id,
      el: document.getElementById(s.id),
      cfg: s.camera,
      service: s,
    })),
    { id: 'booking', el: document.getElementById('booking'), cfg: SITE_CONFIG.booking.camera },
  ];

  // Current smoothed camera state
  const camState = {
    azimuth: SITE_CONFIG.hero.initialCamera.azimuthDeg,
    elevation: SITE_CONFIG.hero.initialCamera.elevationDeg,
    distance: SITE_CONFIG.hero.initialCamera.distance,
    offsetX: 0,
  };

  function lerpAngle(a, b, t) {
    let diff = ((b - a + 540) % 360) - 180;
    return a + diff * t;
  }

  function applyPaintState(beforeMat, afterMat, wipeProgress, wipeColorHex) {
    const u = paintMaterial.userData.wipeUniforms;
    u.uColorA.set(beforeMat.color);
    u.uColorB.set(afterMat.color);
    u.uMetalA.value = beforeMat.metalness;
    u.uMetalB.value = afterMat.metalness;
    u.uRoughA.value = beforeMat.roughness;
    u.uRoughB.value = afterMat.roughness;
    u.uClearA.value = beforeMat.clearcoat;
    u.uClearB.value = afterMat.clearcoat;
    u.uWipeColor.set(wipeColorHex);

    // Car spans roughly Z = -2.3 to +2.3
    u.uWipePos.value = THREE.MathUtils.lerp(-2.5, 2.5, wipeProgress);
    const activeEdge = wipeProgress > 0.02 && wipeProgress < 0.98 ? 1.0 : 0.0;
    u.uWipeStrength.value = activeEdge;
  }

  // Colour swatch click handler
  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const col = SITE_CONFIG.colours.find((c) => c.id === btn.dataset.colourId);
      if (!col) return;
      activeColour = col;
      document.querySelectorAll('.swatch-btn').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });
      colourClickWipe = prefersReducedMotion ? 1.0 : 0.0;
    });
  });

  function updateFromScroll() {
    const vh = window.innerHeight;
    const scrollMid = window.scrollY + vh * 0.5;

    // Determine active section and local progress
    let activeIdx = 0;
    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      if (scrollMid >= top) activeIdx = i;
    }

    const cur = sections[activeIdx];
    const next = sections[Math.min(activeIdx + 1, sections.length - 1)];

    const curTop = cur.el.offsetTop;
    const curHeight = Math.max(1, cur.el.offsetHeight);
    const localT = THREE.MathUtils.clamp((scrollMid - curTop) / curHeight, 0, 1);

    // Camera interpolation between cur and next
    const isNarrow = window.innerWidth <= 860;
    const targetAz = lerpAngle(cur.cfg.azimuthDeg, next.cfg.azimuthDeg, localT * 0.45);
    const targetEl = THREE.MathUtils.lerp(cur.cfg.elevationDeg, next.cfg.elevationDeg, localT * 0.45);
    const targetDist = THREE.MathUtils.lerp(
      cur.cfg.distance + (isNarrow ? 1.35 : 0),
      next.cfg.distance + (isNarrow ? 1.35 : 0),
      localT * 0.45
    );
    const targetOffX = isNarrow
      ? 0
      : THREE.MathUtils.lerp(cur.cfg.carOffsetX || 0, next.cfg.carOffsetX || 0, localT * 0.45);

    const smooth = prefersReducedMotion ? 1.0 : 0.1;
    camState.azimuth = lerpAngle(camState.azimuth, targetAz, smooth);
    camState.elevation = THREE.MathUtils.lerp(camState.elevation, targetEl, smooth);
    camState.distance = THREE.MathUtils.lerp(camState.distance, targetDist, smooth);
    camState.offsetX = THREE.MathUtils.lerp(camState.offsetX, targetOffX, smooth);

    // Material transition based on active section
    if (cur.id === 'hero') {
      const m = SITE_CONFIG.services[0].materialTransition.after;
      applyPaintState(m, m, 1.0, '#ffffff');
      hudPaint.textContent = SITE_CONFIG.hero.initialPaintLabel;
    } else if (cur.service) {
      const mt = cur.service.materialTransition;
      const afterMat = mt.after || activeColour.material;
      const afterLabel = cur.service.hasColourSwatches ? activeColour.hudLabel : mt.afterLabel;

      // Wipe completes between 20% and 62% of the service section
      let wipeT = THREE.MathUtils.smoothstep(localT, 0.2, 0.62);
      if (cur.service.hasColourSwatches && colourClickWipe < 1.0) {
        colourClickWipe = Math.min(1.0, colourClickWipe + 0.035);
        wipeT = Math.min(wipeT, colourClickWipe);
      }
      if (prefersReducedMotion) wipeT = localT >= 0.35 ? 1.0 : 0.0;

      applyPaintState(mt.before, afterMat, wipeT, mt.wipeColor);
      hudPaint.textContent = wipeT > 0.5 ? afterLabel : mt.beforeLabel;
    } else if (cur.id === 'booking') {
      const m = activeColour.material;
      applyPaintState(m, m, 1.0, '#ffffff');
      hudPaint.textContent = activeColour.hudLabel;
    }

    // Update HUD camera readout
    const azDisp = Math.round(((camState.azimuth % 360) + 360) % 360)
      .toString()
      .padStart(3, '0');
    const elDisp = Math.round(camState.elevation).toString().padStart(2, '0');
    hudCamera.textContent = `${azDisp}° / ${elDisp}°`;

    // Update active nav & progress ticks
    ticks.forEach((t, idx) => t.classList.toggle('is-active', idx === activeIdx));
    navLinks.forEach((a) => {
      const target = a.dataset.navTarget;
      const isMatch =
        target === cur.id ||
        (target === 'service-correction' &&
          ['service-correction', 'service-ceramic', 'service-ppf'].includes(cur.id)) ||
        (target === 'pricing' && cur.id === 'booking');
      a.classList.toggle('is-active', isMatch);
    });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    updateFromScroll();

    const azRad = THREE.MathUtils.degToRad(camState.azimuth);
    const elRad = THREE.MathUtils.degToRad(camState.elevation);

    const x = camState.distance * Math.cos(elRad) * Math.sin(azRad);
    const y = camState.distance * Math.sin(elRad) + 0.62;
    const z = camState.distance * Math.cos(elRad) * Math.cos(azRad);

    camera.position.set(x, y, z);
    camera.lookAt(0, 0.52, 0);

    // Screen-space horizontal offset so car stays clear of left/right text panels
    if (Math.abs(camState.offsetX) > 0.001) {
      camera.translateX(-camState.offsetX);
    }

    if (!prefersReducedMotion) {
      particles.rotation.y = clock.getElapsedTime() * 0.018;
    }

    renderer.render(scene, camera);
  }

  animate();
}

// Boot
hydratePage();
setupModal();
initStudio3D();
