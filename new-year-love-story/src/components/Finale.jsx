import { useEffect, useState } from 'react'
import Bouncer from './Bouncer'

// A soft, low cinematic hit made in the browser, so no file is needed.
function boom(ctx) {
  if (!ctx) return
  const t = ctx.currentTime
  ;[55, 82.5, 110].forEach((f) => {
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.frequency.value = f
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.05)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3)
    o.connect(g).connect(ctx.destination)
    o.start(t); o.stop(t + 3)
  })
}

// Seconds: 3.5 memories, 6 clock, 16 midnight, 19 THE END, 22 End?, 25 Not yet, 28 Never, 34 curtains, 40 credits
export default function Finale({ audio, onDone }) {
  const [t, setT] = useState(0)
  useEffect(() => { new Image().src = '/assets/images/never.webp' }, [])
  useEffect(() => {
    const id = setInterval(() => setT((v) => v + 0.5), 500)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (t === 16 || t === 34) boom(audio.current)
    if (t === 40) onDone()
  }, [t])
  const midnight = t >= 16
  const time = midnight ? '00:00 AM' : `11:59:${50 + Math.max(0, Math.floor(t - 6))} PM`

  return (
    <section className={`screen finale ${midnight ? 'midnight' : ''}`}>
      {t < 19 && <>
        <p className="rise">And just like that...</p>
        {t >= 3.5 && <h1 className="rise">365 days of memories.</h1>}
        {t >= 6 && <div className="clock rise">{time}</div>}
      </>}
      {t >= 19 && <div className="dark">
        {t < 22 ? <h1 key="end" className="rise">THE END</h1>
          : t < 25 ? <div key="q" className="beat rise"><img src="/assets/images/end-cat.jpg" alt="Confused cat" /><h1>End?</h1></div>
          : t < 28 ? <div key="no" className="beat rise"><img src="/assets/images/notyet-cat.jpg" alt="Cat saying no" /><h1>Not yet.</h1></div>
          : <div key="never" className="beat"><Bouncer src="/assets/images/never.webp" /><h1 className="never">Never!</h1></div>}
      </div>}
      {t >= 34 && <><div className="curtain left" /><div className="curtain right" /></>}
    </section>
  )
}
