import type { ReactNode } from 'react'

const paths = {
  arrow: <><path d="M3 12h17m-6-6 6 6-6 6" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  play: <><circle cx="12" cy="12" r="10" /><path fill="currentColor" stroke="none" d="m10 7.5 7 4.5-7 4.5z" /></>,
  leaf: <><path d="M3 21c4-6 9-11 15-16M5 16C1 4 13 5 21 2c-1 9-2 18-12 17a7 7 0 0 1-4-3Z" /></>,
  savings: <><ellipse cx="15.5" cy="5" rx="6.5" ry="2.8" /><path d="M9 5v3m13-3v10c0 2-4 3.2-7 3m7-9.5c0 1.7-2.2 2.6-5.3 2.9M22 12c0 1.8-2.4 2.6-5.5 3" /><ellipse cx="8" cy="11" rx="6.5" ry="2.8" /><path d="M1.5 11v7.5c0 4 13 4 13 0V11M1.5 15c0 3.8 13 3.8 13 0" /></>,
  bolt: <path d="M11 2h9l-6 8h6L8 23l2-10H3z" />,
  home: <><path d="m1.5 11 10.5-9 10.5 9M4 9v12h6v-7h4v7h6V9" /></>,
  business: <><path d="M2 21h21M4 21V5l5-3h6v19m0-14h5v14M7 7h1m3 0h1M7 11h1m3 0h1m-5 4h1m3 0h1m5-4h.5m-.5 4h.5M8 21v-3h3v3" /></>,
  factory: <><path d="M1 21h22M3 21V12l5-4 3 4 4-4 3 4V2h3v19M6 16h2m3 0h2" /></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths
export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
