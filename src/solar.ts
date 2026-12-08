import type { IconName } from './components/Icon'

export type Solution = { name: string; summary: string; icon: IconName; detail: string; considerations: string[] }
export const solutions: Solution[] = [
  { name: 'Residential Solar', summary: 'Clean power for your home', icon: 'home', detail: 'Use your rooftop to power everyday life, from the first cup of tea to the afternoon cooling load.', considerations: ['Usable roof area and shade', 'Daytime household consumption', 'Space for an inverter'] },
  { name: 'Commercial Solar', summary: 'Smart energy for businesses', icon: 'business', detail: 'Match a solar installation to the hours your shop, office or business uses the most electricity.', considerations: ['Business operating hours', 'Recent electricity bills', 'Roof access for maintenance'] },
  { name: 'Industrial Solar', summary: 'High-performance solar solutions', icon: 'factory', detail: 'Plan a larger installation around production shifts, equipment demand and available space.', considerations: ['Shift and machinery schedules', 'Connected electrical load', 'Roof or ground clearance'] },
  { name: 'Off-Grid Solutions', summary: 'Reliable power, anywhere', icon: 'leaf', detail: 'Pair generation with storage to run essential equipment where grid access is limited.', considerations: ['Essential appliances', 'Hours of backup required', 'Battery and panel space'] },
]
export const steps = [
  { title: 'Understand your usage', body: 'Start with your electricity bills and the hours you use the most power.' },
  { title: 'Design around your roof', body: 'Roof space, shade and orientation help determine the layout and system size.' },
  { title: 'Install and switch on', body: 'After installation and electrical checks, track generation and see how your system performs.' },
]
