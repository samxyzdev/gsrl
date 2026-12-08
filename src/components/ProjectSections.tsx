import rooftop from '../assets/solar/rooftop.jpg'
import { solutions, steps, type Solution } from '../solar'
import { Icon } from './Icon'

export function SolutionCards({ onSelect }: { onSelect: (s: Solution) => void }) {
  return <section id="solutions" className="solution-band" aria-label="Explore solar solutions"><div className="shell grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{solutions.map(s => <button className="solution-card" key={s.name} onClick={() => onSelect(s)}><Icon name={s.icon} size={44}/><span><b>{s.name}</b><small>{s.summary}</small></span></button>)}</div></section>
}
export function ProjectSections({ onSelect }: { onSelect: (s: Solution) => void }) {
  return <>
    <section id="about" className="about-section shell"><div><p className="eyebrow">About SolarVerse</p><h2>From sunlight to <em>everyday power.</em></h2><p className="section-intro">A solar project starts with how you live and work. Here’s how to plan a system around your space.</p></div>
    <ol className="process-list">{steps.map((s,i) => <li key={s.title}><span>0{i+1}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></li>)}</ol></section>
    <section id="projects" className="project-section shell"><div className="project-photo"><img loading="lazy" src={rooftop} width="832" height="658" alt="Rooftop solar panels on a sunlit home"/></div><div className="project-copy"><p className="eyebrow">Project examples</p><h2>What could solar look like <em>for you?</em></h2>
    <div className="project-links">{[[0,'A family home'],[1,'A daytime business'],[3,'An off-grid retreat']].map(([index,label]) => <button key={index} onClick={() => onSelect(solutions[Number(index)])}>{label}<Icon name="arrow" size={19}/></button>)}</div></div></section>
  </>
}
