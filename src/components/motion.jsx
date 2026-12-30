import { motion } from 'framer-motion'

// The house easing. Things settle, they do not stop.
export const EASE = [0.22, 1, 0.36, 1]

export const stagger = { show: { transition: { staggerChildren: 0.055 } } }

export const rise = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
}

export const pop = {
  hidden: { opacity: 0, scale: 0.7 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.3, 1.4, 0.5, 1] } },
}

/** Wraps a screen so its children arrive one after another. */
export function Screen({ children, className = '' }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  )
}

export const Item = motion.div
