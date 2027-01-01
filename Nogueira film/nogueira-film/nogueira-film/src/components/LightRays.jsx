// Shader "Light Rays" do React Bits (MIT + Commons Clause v1.0). Licença integral em ../generated/shaders.js
import { useEffect, useRef } from 'react'
import { VERTEX, FRAGMENT } from '../generated/shaders.js'
export default function LightRays() {
  const ref = useRef(null)
  useEffect(() => {
    const box = ref.current, hero = box.parentElement, c = document.createElement('canvas')
    const gl = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
    if (!gl) return
    const shaders = [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].map(([t, src]) => {
      const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s })
    const p = gl.createProgram()
    shaders.forEach((s) => gl.attachShader(p, s))
    gl.linkProgram(p)
    const limpar = () => { shaders.forEach((s) => gl.deleteShader(s)); gl.deleteProgram(p); gl.getExtension('WEBGL_lose_context')?.loseContext(); c.remove() }
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return limpar
    box.append(c)
    const vao = gl.createVertexArray()
    gl.useProgram(p); gl.bindVertexArray(vao)
    const u = (n) => gl.getUniformLocation(p, n)
    // Ajustes mais difusos que o original (uIntensity, uOpacity, uHaze, uSharpness)
    const fixos = { uSpread: .8, uLength: 2.5, uFade: 1, uSaturation: .9, uPulsating: 0, uNoise: 0, uDistortion: 0, uDensity: .8, uSharpness: .2, uGlow: .5, uHaze: .45, uAtmosphere: .7, uIntensity: .7, uLight: 0, uOpacity: .65 }
    Object.entries(fixos).forEach(([k, v]) => gl.uniform1f(u(k), v))
    gl.uniform3f(u('uColor'), .25, .48, 1); gl.uniform2f(u('uIntro'), 2.6, 1); gl.uniform4fv(u('uPulses'), new Float32Array(16))
    const [res, esc, tm, fonte, mira, alc, sombra] = ['uResolution', 'uScale', 'uTime', 'uSource', 'uAim', 'uReach', 'uShadow'].map(u)
    let W = 1, H = 1, R = 1, mx = .5, my = .5, ax = .5, ay = .5, dentro = 0, pres = 0, t = 0, last = 0, raf = 0, visivel = true
    const parado = matchMedia('(prefers-reduced-motion: reduce)').matches
    const draw = () => {
      const sx = W * .5, sy = -H * .2, dx = ax * W - sx, dy = ay * H - sy, l = Math.hypot(dx, dy) || 1
      const bx = dx / l * .12, by = 1 + (dy / l - 1) * .12, bl = Math.hypot(bx, by)
      gl.viewport(0, 0, c.width, c.height)
      gl.uniform2f(res, c.width, c.height); gl.uniform1f(esc, R); gl.uniform1f(tm, t); gl.uniform2f(fonte, sx, sy)
      gl.uniform2f(mira, bx / bl, by / bl); gl.uniform1f(alc, Math.max(W, H)); gl.uniform4f(sombra, ax * W, ay * H, pres, 16)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const size = () => { const r = hero.getBoundingClientRect(); W = r.width; H = r.height; R = Math.min(devicePixelRatio || 1, .6); c.width = Math.round(W * R); c.height = Math.round(H * R); draw() }
    const frame = (n) => {
      const dt = Math.min(Math.max((n - last) / 1000, 0), .05); last = n; t += dt * .6
      const s = 1 - Math.exp(-dt / .35); ax += (mx - ax) * s; ay += (my - ay) * s; pres += (dentro - pres) * s
      draw(); raf = visivel ? requestAnimationFrame(frame) : 0
    }
    const wake = () => { if (!raf && visivel && !parado) { last = performance.now(); raf = requestAnimationFrame(frame) } }
    const move = (e) => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; dentro = e.pointerType === 'mouse' && my >= 0 && my <= 1 ? 1 : 0 }
    addEventListener('pointermove', move, { passive: true })
    const ro = new ResizeObserver(size); ro.observe(hero)
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; wake() }); io.observe(hero)
    size(); wake()
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); ro.disconnect(); io.disconnect(); gl.deleteVertexArray(vao); limpar() }
  }, [])
  return <div ref={ref} className="hero-rays" aria-hidden="true" />
}
