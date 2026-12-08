import { useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectSections, SolutionCards } from './components/ProjectSections'
import { SolarDialog, type DialogView } from './components/SolarDialog'
import type { Solution } from './solar'
import './App.css'

export default function App() {
  const [view, setView] = useState<DialogView | null>(null)
  const openSolution = (solution: Solution) => setView({ kind: 'solution', solution })
  const openQuote = (solution?: string) => setView({ kind: 'quote', solution })
  return <><a href="#main-content" className="skip-link">Skip to content</a><main id="main-content"><section id="home" className="hero-stage" aria-label="SolarVerse solar power">
    <Header onSolution={openSolution} onQuote={() => openQuote()}/><Hero onWatch={() => setView({ kind: 'watch' })}/>
    </section><SolutionCards onSelect={openSolution}/><ProjectSections onSelect={openSolution}/></main>
    <footer className="shell site-footer"><a href="#home">SolarVerse <small>Solar Power</small></a><button onClick={() => openQuote()}>Get a Free Quote ↗</button></footer>
    {view && <SolarDialog key={view.kind} view={view} onClose={() => setView(null)} onQuote={openQuote}/>}</>
}
