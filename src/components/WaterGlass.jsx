import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * A tumbler, drawn flat: one silhouette, one stroke, one fill.
 * No gradient, no shine, no rim ellipse, no drop shadow. It sits in the
 * same register as the cards and the progress bars.
 */
const GLASS = 'M6 4 L26 4 L23.6 33 Q23.2 36.6 19.8 36.6 L12.2 36.6 Q8.8 36.6 8.4 33 Z'
const TOP = 4
const BOT = 36.6
const SPAN = BOT - TOP

export default function WaterGlass({ w = 26, h = 31, level = 0.78, delay = 0, full = true }) {
  const still = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const waterH = level * SPAN

  return (
    <svg viewBox="0 0 32 40" width={w} height={h} aria-hidden="true" className="shrink-0">
      <defs>
        <clipPath id={`c${uid}`}><path d={GLASS} /></clipPath>
      </defs>

      <path d={GLASS} fill="#EDF4F9" />

      {full && (
        <g clipPath={`url(#c${uid})`}>
          <motion.rect
            x="0" width="32" fill="#2E8FD0"
            initial={{ y: still ? BOT - waterH : BOT, height: still ? waterH : 0 }}
            animate={{ y: BOT - waterH, height: waterH }}
            transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>
      )}

      <path d={GLASS} fill="none" stroke="#9FBCCD" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

/** The row of eight, plus an optional big one in front. */
export function WaterRow({ drunk, goal, hero = false, w = 26, h = 31 }) {
  const row = (
    <div className="flex max-w-[360px] items-end justify-between gap-1">
      {Array.from({ length: goal }, (_, i) => (
        <WaterGlass key={i} w={w} h={h} full={i < drunk} delay={0.3 + i * 0.05} />
      ))}
    </div>
  )
  if (!hero) return row
  return (
    <div className="flex items-end gap-3.5">
      <WaterGlass w={46} h={62} delay={0.24} />
      <div className="min-w-0 flex-1">
        {row}
        <div className="mt-2 text-[11px] text-mut">
          {drunk} verres sur {goal}. Encore {goal - drunk}.
        </div>
      </div>
    </div>
  )
}
