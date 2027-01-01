import { useEffect, useRef } from 'react'

// Flies around the screen and bounces off the walls at random angles.
export default function Bouncer({ src = '/assets/images/bouncer.webp' }) {
  const el = useRef(null)
  useEffect(() => {
    const rand = (a, b) => a + Math.random() * (b - a)
    let x = rand(0, innerWidth / 2), y = rand(0, innerHeight / 2)
    let vx = rand(260, 420), vy = rand(220, 380), last = performance.now(), id
    const move = (now) => {
      const dt = Math.min(now - last, 50) / 1000
      last = now
      const maxX = document.documentElement.clientWidth - el.current.offsetWidth
      const maxY = innerHeight - el.current.offsetHeight
      x += vx * dt
      y += vy * dt
      if (x <= 0 || x >= maxX) { vx = (x <= 0 ? 1 : -1) * rand(260, 420); x = Math.max(0, Math.min(x, maxX)) }
      if (y <= 0 || y >= maxY) { vy = (y <= 0 ? 1 : -1) * rand(220, 380); y = Math.max(0, Math.min(y, maxY)) }
      el.current.style.transform = `translate(${x}px, ${y}px)`
      id = requestAnimationFrame(move)
    }
    id = requestAnimationFrame(move)
    return () => cancelAnimationFrame(id)
  }, [])
  return <img ref={el} className="bouncer" src={src} alt="" />
}
