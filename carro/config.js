/**
 * Central editable configuration for LUSTRE — Detailing Atelier.
 * All branding, navigation, service copy, pricing, colour swatches,
 * packages, booking fields, and asset paths live here.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'LUSTRE',
    atelierLabel: 'DETAILING ATELIER',
    location: 'LOS ANGELES',
    disciplinesLine1: 'CORRECTION · CERAMIC',
    disciplinesLine2: 'FILM · COLOUR',
  },

  assets: {
    modelUrl: './assets/lustre-car.glb',
    envHdrUrl: './assets/studio-led-environment.hdr',
    fallbackImageUrl: './assets/car-fallback.svg',
    dracoDecoderPath: 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/',
  },

  navigation: [
    { label: 'Services', href: '#service-correction' },
    { label: 'Colour', href: '#service-colour' },
    { label: 'Pricing', href: '#pricing' },
  ],
  navCta: {
    label: 'Book an inspection',
    href: '#booking',
  },

  hero: {
    headline: 'Mirror finish,\nmade by hand.',
    scrollHint: 'SCROLL TO INSPECT',
    ctaLabel: 'Book an inspection',
    initialPaintLabel: 'OBSIDIAN · GLOSS',
    initialCamera: {
      azimuthDeg: 224,
      elevationDeg: 8,
      distance: 5.5,
      targetOffset: [0, 0.52, 0],
    },
  },

  services: [
    {
      id: 'service-correction',
      indexLabel: '01 / 04',
      category: 'PAINT CORRECTION',
      align: 'left',
      title: 'SWIRLS OUT.\nMIRROR IN.',
      description:
        'Four years of car washes leave haze, swirls and holograms. We cut and polish every panel under inspection light until the paint reflects like glass again.',
      specs: [
        { value: '90%+', label: 'defects removed' },
        { value: '2-stage', label: 'cut and finish' },
        { value: '1–2 days', label: 'in the studio' },
      ],
      pricePrefix: 'FROM',
      price: '$900',
      camera: {
        azimuthDeg: 266,
        elevationDeg: 4,
        distance: 5.4,
        carOffsetX: 0.95,
      },
      materialTransition: {
        beforeLabel: 'AS IT ARRIVED · HAZED',
        afterLabel: 'OBSIDIAN · GLOSS',
        wipeColor: '#e8a85a',
        before: {
          color: '#17171a',
          metalness: 0.18,
          roughness: 0.44,
          clearcoat: 0.18,
          clearcoatRoughness: 0.42,
          envMapIntensity: 0.75,
        },
        after: {
          color: '#09090b',
          metalness: 0.35,
          roughness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          envMapIntensity: 1.65,
        },
      },
    },
    {
      id: 'service-ceramic',
      indexLabel: '02 / 04',
      category: 'CERAMIC COATING',
      align: 'right',
      title: 'GLOSS YOU\nCOULD FALL\nINTO.',
      description:
        'A 9H nano-ceramic layer bonds to the clear coat. Deeper colour, water that beads and rolls off, and a car that washes clean in minutes.',
      specs: [
        { value: '9H', label: 'surface hardness' },
        { value: '5 years', label: 'of protection' },
        { value: '~70%', label: 'wash time' },
      ],
      pricePrefix: 'FROM',
      price: '$1,500',
      camera: {
        azimuthDeg: 294,
        elevationDeg: 24,
        distance: 5.2,
        carOffsetX: -0.95,
      },
      materialTransition: {
        beforeLabel: 'OBSIDIAN · GLOSS',
        afterLabel: 'OBSIDIAN · CERAMIC 9H',
        wipeColor: '#8ad8ff',
        before: {
          color: '#09090b',
          metalness: 0.35,
          roughness: 0.08,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          envMapIntensity: 1.65,
        },
        after: {
          color: '#050507',
          metalness: 0.42,
          roughness: 0.035,
          clearcoat: 1.0,
          clearcoatRoughness: 0.015,
          envMapIntensity: 2.15,
        },
      },
    },
    {
      id: 'service-ppf',
      indexLabel: '03 / 04',
      category: 'PROTECTION FILM',
      align: 'left',
      title: 'STONE CHIPS\nHIT THE FILM.',
      description:
        'Self-healing TPU film takes the gravel, not your paint. Gloss if you love the shine, Stealth if you want the whole car in satin.',
      specs: [
        { value: '8.5 mil', label: 'TPU thickness' },
        { value: 'Self-heals', label: 'with sun heat' },
        { value: '10 years', label: 'warranty' },
      ],
      pricePrefix: 'FROM',
      price: '$2,200',
      camera: {
        azimuthDeg: 332,
        elevationDeg: 8,
        distance: 5.15,
        carOffsetX: 0.95,
      },
      materialTransition: {
        beforeLabel: 'OBSIDIAN · CERAMIC 9H',
        afterLabel: 'OBSIDIAN · STEALTH FILM',
        wipeColor: '#e8e4dc',
        before: {
          color: '#050507',
          metalness: 0.42,
          roughness: 0.035,
          clearcoat: 1.0,
          clearcoatRoughness: 0.015,
          envMapIntensity: 2.15,
        },
        after: {
          color: '#111114',
          metalness: 0.28,
          roughness: 0.34,
          clearcoat: 0.35,
          clearcoatRoughness: 0.32,
          envMapIntensity: 1.15,
        },
      },
    },
    {
      id: 'service-colour',
      indexLabel: '04 / 04',
      category: 'COLOUR CHANGE',
      align: 'right',
      title: 'ANY COLOUR.\nPAINT\nUNTOUCHED.',
      description:
        'Wrap the car in a new finish without touching the factory paint. Tap a colour.',
      specs: [],
      hasColourSwatches: true,
      pricePrefix: 'FROM',
      price: '$4,800',
      camera: {
        azimuthDeg: 158,
        elevationDeg: 8,
        distance: 5.2,
        carOffsetX: -0.95,
      },
      materialTransition: {
        beforeLabel: 'OBSIDIAN · STEALTH FILM',
        afterLabel: 'LIQUID CHROME',
        wipeColor: '#ffffff',
        before: {
          color: '#111114',
          metalness: 0.28,
          roughness: 0.34,
          clearcoat: 0.35,
          clearcoatRoughness: 0.32,
          envMapIntensity: 1.15,
        },
        after: null, // Uses active colour swatch
      },
    },
  ],

  colours: [
    {
      id: 'liquid-chrome',
      label: 'Liquid chrome',
      hudLabel: 'LIQUID CHROME',
      swatchCss: 'radial-gradient(circle at 32% 30%, #ffffff 0%, #c8ccd2 48%, #5e626a 100%)',
      material: {
        color: '#d8dce2',
        metalness: 0.98,
        roughness: 0.045,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.3,
      },
    },
    {
      id: 'racing-green',
      label: 'Racing green',
      hudLabel: 'RACING GREEN',
      swatchCss: 'radial-gradient(circle at 32% 30%, #2d6a4f 0%, #143a2a 60%, #091e15 100%)',
      material: {
        color: '#123928',
        metalness: 0.48,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.75,
      },
    },
    {
      id: 'papaya',
      label: 'Papaya',
      hudLabel: 'PAPAYA ORANGE',
      swatchCss: 'radial-gradient(circle at 32% 30%, #ff9b42 0%, #e85d04 58%, #9d3200 100%)',
      material: {
        color: '#e85d04',
        metalness: 0.38,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.7,
      },
    },
    {
      id: 'nardo-grey',
      label: 'Nardo grey',
      hudLabel: 'NARDO GREY',
      swatchCss: 'radial-gradient(circle at 32% 30%, #8d939b 0%, #5c6168 62%, #3a3e44 100%)',
      material: {
        color: '#63686f',
        metalness: 0.16,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.5,
      },
    },
    {
      id: 'pearl-white',
      label: 'Pearl white',
      hudLabel: 'PEARL WHITE',
      swatchCss: 'radial-gradient(circle at 32% 30%, #ffffff 0%, #ece8df 58%, #c9c3b8 100%)',
      material: {
        color: '#ece8df',
        metalness: 0.22,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 1.55,
      },
    },
  ],

  marqueeWords: ['CORRECT', 'COAT', 'PROTECT', 'INSPECT'],

  booking: {
    title: 'BOOK AN\nINSPECTION.',
    subtitle:
      'Bring the car in for 30 minutes. We measure the paint, show you every defect under our lights and give you a fixed price.',
    ctaLabel: 'Request a slot',
    camera: {
      azimuthDeg: 180,
      elevationDeg: 6,
      distance: 5.55,
      carOffsetX: 0.45,
    },
    form: {
      heading: 'Schedule your 30-minute studio inspection',
      subheading:
        'Select a package and leave your vehicle details. No payment is taken online.',
      submitLabel: 'Confirm inspection request',
      fields: [
        { id: 'name', label: 'Full name', type: 'text', placeholder: 'Alex Mercer', required: true },
        { id: 'contact', label: 'Email or phone', type: 'text', placeholder: 'alex@example.com', required: true },
        { id: 'vehicle', label: 'Vehicle make & model', type: 'text', placeholder: 'e.g. Porsche 911 GT3', required: true },
        { id: 'date', label: 'Preferred date', type: 'date', required: false },
      ],
    },
  },

  packages: [
    {
      id: 'gloss',
      name: 'GLOSS',
      description: 'Two-stage correction and a one-year sealant.',
      price: '$900',
      duration: '/ 2 days',
    },
    {
      id: 'shield',
      name: 'SHIELD',
      description: 'Correction, 5-year ceramic, wheels and glass coated.',
      price: '$2,400',
      duration: '/ 4 days',
    },
    {
      id: 'signature',
      name: 'SIGNATURE',
      description: 'Full-body film, ceramic on top, interior detail.',
      price: '$7,800',
      duration: '/ 6 days',
    },
  ],

  footer: {
    studioLine: 'LUSTRE Detailing Atelier · by appointment · Los Angeles',
    attribution:
      '3D car: "Ferrari 458 Italia" by vicenteFSX14, CC BY 4.0. From the three.js examples: materials changed, badges removed.',
  },
};
