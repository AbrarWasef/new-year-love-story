const credits = [
  ['Directed by', 'Abrar Wasef'],
  ['Produced by', 'The Dushtu Mishti Couple'],
  ['Written by', 'Tokdir'],
  ['Visual Effects by', 'Amader Jhogra'],
  ['Assistant Director', 'Shrestha the Panda'],
  ['VFX Artist', 'Emotional Bacca'],
  ['Sound Design by', 'Niga Nigur Shonshar'],
  ['Costume Design by', 'Bou Er Ichha'],
]

export function Credits({ onDone }) {
  return (
    <section className="screen credits">
      <div className="roll" onAnimationEnd={onDone}>
        {credits.map(([role, name]) => <div key={role}><p>{role}</p><h2>{name}</h2></div>)}
      </div>
    </section>
  )
}

export function Ending({ onReplay }) {
  return (
    <section className="screen ending">
      {Array.from({ length: 30 }, (_, i) => (
        <i key={i} className="dust" style={{ left: `${(i * 53) % 100}%`, animationDelay: `-${(i * 7) % 13}s` }} />
      ))}
      <p className="rise">Every ending is just another beginning.</p>
      <h1 className="rise late">LET'S BEGIN AGAIN.</h1>
      <h2 className="rise later">Shall we? ❤️</h2>
      <button className="btn rise later" onClick={onReplay}>Replay our story</button>
    </section>
  )
}
