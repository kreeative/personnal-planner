import { useId } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * A tumbler, drawn as SVG so it has a real elliptical rim and a rounded base.
 * The water rises into it, and its surface bobs.
 *
 * Interior runs from TOP to BOT in viewBox units; the water is clipped to it,
 * so the meniscus ellipse can overhang and still be cut to the glass walls.
 */
const TOP = 5.6
const BOT = 48
const SPAN = BOT - TOP

const BODY = 'M4.5 5 C5 20 6.8 38 8.2 43.4 C9 46.6 13.4 49.5 20 49.5 '
           + 'C26.6 49.5 31 46.6 31.8 43.4 C33.2 38 35 20 35.5 5 Z'
const INNER = 'M6.2 5.2 C6.7 20 8.4 37.6 9.6 42.7 C10.3 45.5 14.2 47.9 20 47.9 '
            + 'C25.8 47.9 29.7 45.5 30.4 42.7 C31.6 37.6 33.3 20 33.8 5.2 Z'

export default function WaterGlass({ w = 26, h = 31, level = 0.76, delay = 0, full = true }) {
  const still = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const waterH = level * SPAN
  const waterY = BOT - waterH

  return (
    <svg
      viewBox="0 0 40 54" width={w} height={h} aria-hidden="true"
      className="shrink-0 overflow-visible"
      style={{ filter: 'drop-shadow(0 4px 6px rgba(28,74,112,.18))' }}
    >
      <defs>
        <clipPath id={`in${uid}`}><path d={INNER} /></clipPath>
        <linearGradient id={`gl${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".96" />
          <stop offset="1" stopColor="#DCE9F1" stopOpacity=".62" />
        </linearGradient>
        <linearGradient id={`wa${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6FC4EE" />
          <stop offset="0.5" stopColor="#2E8FD0" />
          <stop offset="1" stopColor="#17639F" />
        </linearGradient>
      </defs>

      {/* the glass itself */}
      <path d={BODY} fill={`url(#gl${uid})`} />
      <ellipse cx="20" cy="5" rx="15.5" ry="3.2" fill={`url(#gl${uid})`} />

      {/* the water, clipped to the interior so it can never escape the walls */}
      {full && (
        <motion.g
          clipPath={`url(#in${uid})`}
          initial={{ y: still ? 0 : waterH }}
          animate={{ y: 0 }}
          transition={{ duration: 1.05, delay, ease: [0.34, 1.02, 0.4, 1] }}
        >
          <rect x="2" y={waterY} width="36" height={waterH + 3} fill={`url(#wa${uid})`} />
          <motion.ellipse
            cx="20" rx="15.5" ry="1.6" fill="#8FD6F7"
            initial={{ cy: waterY }}
            animate={still ? { cy: waterY } : { cy: [waterY - 0.5, waterY + 0.5, waterY - 0.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay }}
          />
        </motion.g>
      )}

      {/* rim, drawn over the water so the glass reads as open at the top */}
      <ellipse cx="20" cy="5" rx="15.5" ry="3.2" fill="none" stroke="#9FBCCD" strokeWidth="1.1" />
      <path d={BODY} fill="none" stroke="#9FBCCD" strokeWidth="1.1" strokeLinejoin="round" />

      {/* the shine down the side */}
      <path d="M10.2 9 C10.6 19 11.6 31 12.4 38" fill="none" stroke="#FFFFFF"
            strokeOpacity=".85" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** The row of eight, plus an optional big one in front. */
export function WaterRow({ drunk, goal, hero = false, w = 26, h = 31 }) {
  const row = (
    <div className="flex max-w-[360px] items-end justify-between gap-1">
      {Array.from({ length: goal }, (_, i) => (
        <WaterGlass key={i} w={w} h={h} full={i < drunk} delay={0.32 + i * 0.055} />
      ))}
    </div>
  )
  if (!hero) return row
  return (
    <div className="flex items-end gap-3.5">
      <WaterGlass w={46} h={62} delay={0.25} />
      <div className="min-w-0 flex-1">
        {row}
        <div className="mt-2 text-[11px] text-mut">
          {drunk} verres sur {goal}. Encore {goal - drunk}.
        </div>
      </div>
    </div>
  )
}
