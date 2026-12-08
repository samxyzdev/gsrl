import { Icon, type IconName } from './Icon'

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: 'leaf', title: 'Eco-Friendly', text: 'A cleaner, greener planet' },
  { icon: 'savings', title: 'Cost Savings', text: 'Lower your energy bills' },
  { icon: 'bolt', title: 'Reliable Power', text: 'Clean energy, day after day' },
]
export function Hero({ onWatch }: { onWatch: () => void }) {
  return <div className="hero-copy shell">
    <p className="eyebrow">Clean energy for a brighter tomorrow</p>
    <h1>Power Your Home with<br/><em>Clean, Reliable</em> <strong>Solar Energy</strong></h1>
    <p className="intro">Save on electricity bills, reduce your carbon footprint, and switch to a more sustainable way of living.</p>
    <div className="hero-actions"><a className="pill primary" href="#solutions">Explore Solar Solutions <Icon name="arrow" size={20}/></a><button className="pill outline" onClick={onWatch}><Icon name="play" size={24}/> Watch How It Works</button></div>
    <ul className="benefits">{benefits.map(b => <li key={b.title}><Icon name={b.icon} size={32}/><div><b>{b.title}</b><small>{b.text}</small></div></li>)}</ul>
  </div>
}
