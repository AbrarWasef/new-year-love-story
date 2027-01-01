import { useEffect, useRef, useState } from 'react'
import { media } from './data/memories'
import Invite from './components/Invite'
import Opening from './components/Opening'
import Timeline from './components/Timeline'
import Finale from './components/Finale'
import { Credits, Ending } from './components/Credits'

export default function App() {
  const [scene, setScene] = useState('invite')
  const music = useRef(null)
  const audioCtx = useRef(null)
  const fade = useRef()

  const play = () => {
    const a = music.current
    clearInterval(fade.current)
    a.volume = 0
    a.play().then(() => {
      fade.current = setInterval(() => {
        a.volume = Math.min(media.musicVolume, a.volume + 0.02)
        if (a.volume >= media.musicVolume) clearInterval(fade.current)
      }, 120)
    }).catch(() => {})
  }
  // Runs inside the YES click, so the browser allows sound.
  const start = () => {
    // Unlock the song silently during this tap; it starts after the celebration.
    const a = music.current
    a.muted = true
    a.play().then(() => { a.pause(); a.muted = false }).catch(() => { a.muted = false })
    new Audio(media.celebration).play().catch(() => {})
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (Ctx) audioCtx.current ||= new Ctx()
    audioCtx.current?.resume()
  }
  useEffect(() => { window.scrollTo(0, 0) }, [scene])
  const sceneNow = useRef(scene)
  useEffect(() => {
    sceneNow.current = scene
    if (scene === 'invite') { clearInterval(fade.current); music.current.pause() }
    if (scene === 'opening') { music.current.currentTime = 0; play() }
  }, [scene])
  // No mute button: if the phone blocks or pauses the song, any tap resumes it.
  useEffect(() => {
    const resume = () => {
      if (sceneNow.current !== 'invite' && music.current.paused) play()
    }
    const events = ['click', 'touchend', 'keydown']
    events.forEach((n) => window.addEventListener(n, resume))
    return () => events.forEach((n) => window.removeEventListener(n, resume))
  }, [])

  return (
    <main>
      <audio ref={music} src={media.music} loop preload="auto" />
      {scene === 'invite' && <Invite onYes={start} onDone={() => setScene('opening')} />}
      {scene === 'opening' && <Opening onDone={() => setScene('story')} />}
      {scene === 'story' && <Timeline onEnd={() => setScene('finale')} />}
      {scene === 'finale' && <Finale audio={audioCtx} onDone={() => setScene('credits')} />}
      {scene === 'credits' && <Credits onDone={() => setScene('ending')} />}
      {scene === 'ending' && <Ending onReplay={() => setScene('invite')} />}
    </main>
  )
}
