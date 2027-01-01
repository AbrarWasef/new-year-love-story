import { useEffect, useRef, useState } from 'react'
import { memories } from '../data/memories'

function Photo({ src, month }) {
  const [bad, setBad] = useState(false)
  return (
    <div className="photo">
      {bad ? <span>Add {src.split('/').pop()}</span>
        : <><img className="blur" src={src} alt="" aria-hidden="true" loading="lazy" /><img src={src} alt={`Our ${month}`} loading="lazy" onError={() => setBad(true)} /></>}
    </div>
  )
}

export default function Timeline({ onEnd }) {
  const root = useRef(null)
  const end = useRef(null)
  useEffect(() => {
    const reveal = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target) }
    }), { threshold: 0.2 })
    root.current.querySelectorAll('.chapter').forEach((el) => reveal.observe(el))
    const last = new IntersectionObserver(([e]) => e.isIntersecting && onEnd(), { threshold: 0.9 })
    last.observe(end.current)
    return () => { reveal.disconnect(); last.disconnect() }
  }, [])

  return (
    <div ref={root} className="story">
      <header className="screen"><h1>Our 2026</h1><p>Scroll to watch it unfold.</p></header>
      {memories.map((m, i) => (
        <article className="chapter" key={m.month}>
          <Photo src={m.image} month={m.month} />
          <div className="text">
            <small>Chapter {String(i + 1).padStart(2, '0')}{m.date && `, ${m.date}`}</small>
            <h2>{m.month}</h2>
            <h3>{m.title}</h3>
            <p>{m.story}</p>
          </div>
        </article>
      ))}
      <div ref={end} className="sentinel"><p>One last scene...</p></div>
    </div>
  )
}
