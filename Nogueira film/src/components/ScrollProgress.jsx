import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
export default function ScrollProgress() {
  const ref = useRef(null)
  useGSAP(() => { gsap.fromTo(ref.current, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } }) })
  return <div ref={ref} className="progress" aria-hidden="true" />
}
