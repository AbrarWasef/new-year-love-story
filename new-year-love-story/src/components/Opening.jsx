import { useEffect, useState } from 'react'

// 0s title, 3.8s year, 6.8s fade into the roadmap
export default function Opening({ onDone }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const ids = [
      setTimeout(() => setStep(1), 3800),
      setTimeout(() => setStep(2), 6800),
    ]
    return () => ids.forEach(clearTimeout)
  }, [])
  useEffect(() => {
    if (step !== 2) return
    const id = setTimeout(onDone, 1200)
    return () => clearTimeout(id)
  }, [step])

  return (
    <section className={`screen opening ${step === 2 ? 'out' : ''}`}>
      <div className="bar top" /><div className="bar bottom" />
      {step === 0
        ? <h1 key="a" className="title">Let's see how it began...</h1>
        : <h1 key="b" className="title">2026</h1>}
      <button className="btn skip" onClick={() => setStep(2)}>Skip</button>
    </section>
  )
}
