import { useEffect, useRef, useState } from 'react'
import logo from '../assets/solar/wordmark.png'
import { solutions, type Solution } from '../solar'
import { Icon } from './Icon'

export function Header({ onSolution, onQuote }: { onSolution: (solution: Solution) => void; onQuote: () => void }) {
  const [mobile, setMobile] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  function close() { setMobile(false); setDropdown(false) }
  useEffect(() => {
    function outside(event: PointerEvent) { if (!header.current?.contains(event.target as Node)) close() }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (dropdown) { setDropdown(false); trigger.current?.focus() }
      else if (mobile) { setMobile(false); menuTrigger.current?.focus() }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [dropdown, mobile])
  return <header className="site-header shell" ref={header}>
    <a className="brand" href="#home" aria-label="SolarVerse home" onClick={close}><img src={logo} alt="SolarVerse Solar Power" width="226" height="86" /></a>
    <button className="menu-toggle" ref={menuTrigger} aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-expanded={mobile} aria-controls="main-nav" onClick={() => { setMobile(!mobile); setDropdown(false) }}><Icon name={mobile ? 'close' : 'menu'} /></button>
    <nav id="main-nav" aria-label="Main navigation" className={mobile ? 'main-nav open' : 'main-nav'}>
      <a href="#home" onClick={close} className="home-link">Home</a><a href="#about" onClick={close}>About</a>
      <div className="nav-solutions"><button ref={trigger} aria-expanded={dropdown} aria-controls="solution-links" onClick={() => setDropdown(!dropdown)}>Solutions <Icon name="chevron" size={16}/></button>
      {dropdown && <div id="solution-links" className="dropdown">{solutions.map(s => <button key={s.name} onClick={() => { close(); onSolution(s) }}><Icon name={s.icon} size={19}/>{s.name}</button>)}</div>}</div>
      <a href="#projects" onClick={close}>Projects</a><button onClick={() => { close(); onQuote() }}>Contact</button>
    </nav>
    <button className="pill primary header-quote" onClick={onQuote}>Get a Free Quote <Icon name="arrow" size={20}/></button>
  </header>
}
