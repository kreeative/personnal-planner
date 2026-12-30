import { motion, useReducedMotion } from 'framer-motion'

/**
 * A tumbler that fills with blue water when it comes on screen.
 * The waterline is a row of curves that drifts sideways, so the surface keeps moving.
 */
const SHAPE = 'polygon(4% 0, 96% 0, 89% 86%, 82% 99%, 18% 99%, 11% 86%)'

export default function WaterGlass({ w = 26, h = 31, level = 0.76, delay = 0, full = true }) {
  const still = useReducedMotion()
  return (
    <span
      className="relative inline-block shrink-0"
      style={{
        width: w, height: h, clipPath: SHAPE,
        background: 'linear-gradient(150deg, rgba(255,255,255,.97), rgba(219,233,242,.6))',
        filter:
          'drop-shadow(0 0 .75px #9FBCCD) drop-shadow(0 0 .75px rgba(159,188,205,.75)) drop-shadow(0 5px 7px rgba(28,74,112,.2))',
      }}
      aria-hidden
    >
      {full && (
        <motion.i
          className="absolute inset-x-0 bottom-0 block"
          initial={{ height: still ? `${level * 100}%` : 0 }}
          animate={{ height: `${level * 100}%` }}
          transition={{ duration: 1.1, delay, ease: [0.34, 1.02, 0.4, 1] }}
          style={{ background: 'linear-gradient(180deg, #63BCEA, #2E8FD0 52%, #1A6AA9)' }}
        >
          <i
            className="absolute -top-[3px] left-[-50%] h-1.5 w-[220%] animate-wave"
            style={{
              background:
                'radial-gradient(ellipse 11px 4px at 11px 3px, #7FCDF2 62%, transparent 63%) 0 0/22px 6px repeat-x',
            }}
          />
        </motion.i>
      )}
      {/* the shine down the side */}
      <i
        className="absolute left-[16%] top-[10%] h-[54%] w-[12%] rounded-full"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,.06))' }}
      />
    </span>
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
