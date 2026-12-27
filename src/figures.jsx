/* Gemalte Miniaturen je Volk. Dateien: assets/fig/<volk>-<m|f>.webp und …-face.webp. Fehlt eine Fassung, gilt die andere. */
import { cn } from '@/lib/utils'
import { C } from './store'

const files = import.meta.glob('./assets/fig/*.webp', { eager: true, query: '?url', import: 'default' })
const url = (race, look, face) => files['./assets/fig/' + race + '-' + look + (face ? '-face' : '') + '.webp']
export const hasBoth = race => !!(url(race, 'm') && url(race, 'f'))
export const figureUrl = (c, face) => { const r = c.race || 'human', l = c.look === 'f' ? 'f' : 'm'; return url(r, l, face) || url(r, l === 'f' ? 'm' : 'f', face) }

/* race überschreibt das Volk des Charakters (Vorschau). Ohne Volk erscheint ein Umriss. */
export function Figure({ c = C, race, bust, className }) {
  const x = race ? { race, look: c.look } : c
  return <img src={figureUrl(x, bust)} alt="" draggable="false" className={cn('block object-contain', !bust && 'fig object-bottom', !x.race && 'fig-blank', className)} />
}
