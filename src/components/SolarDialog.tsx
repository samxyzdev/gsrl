import { useEffect, useRef, useState, type FormEvent } from 'react'
import { solutions, steps, type Solution } from '../solar'
import { Icon } from './Icon'

export type DialogView = { kind: 'quote'; solution?: string } | { kind: 'watch' } | { kind: 'solution'; solution: Solution }

function QuoteForm({ initial = solutions[0].name }: { initial?: string }) {
  const [brief, setBrief] = useState('')
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBrief(`Solar quote request\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nLocation: ${data.get('location')}\nSolution: ${data.get('solution')}`)
  }
  return <><p className="eyebrow">Solar project enquiry</p><h2 id="dialog-title">Get a free <em>quote.</em></h2><p>Prepare a project brief to share with your solar installer.</p>
    <form className="quote-form" onSubmit={prepare} onChange={() => setBrief('')}>
      <label>Your name<input autoComplete="name" name="name" required maxLength={100}/></label><label>Email address<input autoComplete="email" type="email" name="email" required maxLength={254}/></label>
      <label>City or town<input autoComplete="address-level2" name="location" required maxLength={120}/></label><label>Solar solution<select name="solution" defaultValue={initial}>{solutions.map(s => <option key={s.name}>{s.name}</option>)}</select></label>
      <button className="pill primary" type="submit">Prepare my enquiry <Icon name="arrow" size={18}/></button>
    </form>{brief && <div className="brief-result" role="status"><p>Your enquiry is ready to share.</p><a download="solar-quote-request.txt" href={'data:text/plain;charset=utf-8,' + encodeURIComponent(brief)}>Download project brief ↓</a></div>}</>
}
function Walkthrough() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (step === steps.length - 1) setPlaying(false)
      else setStep(step + 1)
    }, 5500)
    return () => clearTimeout(timer)
  }, [playing, step])
  return <><p className="eyebrow">How it works</p><h2 id="dialog-title">Your solar <em>journey.</em></h2><div className="walk-scene" aria-hidden="true"><Icon name={(['sun','home','bolt'] as const)[step]} size={70}/></div>
  <div className="step-tabs" aria-label="Walkthrough steps">{steps.map((s,i) => <button key={s.title} aria-current={i === step ? 'step' : undefined} onClick={() => { setStep(i); setPlaying(false) }}>Step {i+1}</button>)}</div><h3>{steps[step].title}</h3><p>{steps[step].body}</p>
  <button className="pill outline" onClick={() => { if (!playing && step === steps.length - 1) setStep(0); setPlaying(!playing) }}>{playing ? 'Pause walkthrough' : step === steps.length - 1 ? 'Replay walkthrough' : 'Play walkthrough'}</button></>
}
export function SolarDialog({ view, onClose, onQuote }: { view: DialogView; onClose: () => void; onQuote: (solution: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { el.close(); document.body.style.overflow = overflow }
  }, [])
  return <dialog ref={ref} className="solar-dialog" aria-labelledby="dialog-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose() }}><div className="dialog-body">
    <button className="close-dialog" aria-label="Close dialog" onClick={onClose}><Icon name="close" size={20}/></button>
    {view.kind === 'quote' && <QuoteForm initial={view.solution}/>}
    {view.kind === 'watch' && <Walkthrough/>}
    {view.kind === 'solution' && <><p className="eyebrow">Solar solutions</p><h2 id="dialog-title">{view.solution.name}</h2><p>{view.solution.detail}</p><h3>What to consider</h3><ul className="considerations">{view.solution.considerations.map(item => <li key={item}>{item}</li>)}</ul><button className="pill primary" onClick={() => onQuote(view.solution.name)}>Plan this project <Icon name="arrow" size={18}/></button></>}
  </div></dialog>
}
