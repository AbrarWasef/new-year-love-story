import { useMemo, useRef, useState } from 'react'
import Bouncer from './Bouncer'

const colors = ['#810100', '#c21a18', '#EDEBDD', '#fff']
const rand = (a, b) => a + Math.random() * (b - a)

export default function Invite({ onYes, onDone }) {
  const [yes, setYes] = useState(false)
  const [pos, setPos] = useState(null)
  const yesRef = useRef(null)
  const noRef = useRef(null)
  const escape = (e) => {
    e.preventDefault()
    const { offsetWidth: w, offsetHeight: h } = noRef.current
    const y = yesRef.current.getBoundingClientRect()
    let x = 16, t = 16
    for (let i = 0; i < 40; i++) {
      x = rand(16, window.innerWidth - w - 16)
      t = rand(16, window.innerHeight - h - 16)
      const hitsYes = x < y.right + 20 && x + w > y.left - 20 && t < y.bottom + 20 && t + h > y.top - 20
      if (!hitsYes && Math.hypot(x + w / 2 - (e.clientX || 0), t + h / 2 - (e.clientY || 0)) > 130) break
    }
    setPos({ left: x, top: t })
  }
  const accept = () => { setYes(true); onYes(); setTimeout(onDone, 8000) }
  const bits = useMemo(() => Array.from({ length: 120 }, (_, i) => ({
    '--x': `${rand(-55, 55)}vw`, '--y': `${rand(-50, 20)}vh`, '--r': `${rand(-720, 720)}deg`,
    background: colors[i % 4], animationDelay: `${rand(0, 0.4)}s`,
  })), [])

  if (yes) return (
    <section className="screen yay">
      {bits.map((s, i) => <i key={i} className="bit" style={s} />)}
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className="heart" style={{ left: `${(i * 37) % 95}%`, animationDelay: `${(i % 7) * 0.4}s` }}>♥</span>
      ))}
      <Bouncer />
      <img className="cat rise" src="/assets/images/cat.jpg" alt="Smiling cat" />
      <h1 className="rise">Yeppieee!!</h1>
      <p className="rise late">Looks like we're going on another adventure together.</p>
    </section>
  )
  return (
    <section className="screen">
      <p className="rise">Before we begin another year...</p>
      <h1 className="rise late">Wanna go on a date with me?</h1>
      <div className="row">
        <button ref={yesRef} className="btn solid" onClick={accept}>YES ❤️</button>
        <span className="slot">
          <button ref={noRef} className={`btn no ${pos ? 'loose' : ''}`} style={pos || undefined}
            onPointerEnter={escape} onPointerDown={escape} onClick={escape}>NO</button>
        </span>
      </div>
    </section>
  )
}
