import { motion } from 'framer-motion'
import { rise } from './motion'

const TONE = {
  outline: 'border border-line bg-transparent shadow-e1',
  well: 'bg-well shadow-e1',
  ink: 'bg-ink text-cream shadow-ed',
  cocoa: 'bg-cocoa text-cream shadow-ed',
}

export default function Card({ tone = 'outline', className = '', children, as = 'div', ...rest }) {
  const C = motion[as] || motion.div
  return (
    <C variants={rise} className={`rounded-2xl ${TONE[tone]} ${className}`} {...rest}>
      {children}
    </C>
  )
}

export function Eyebrow({ children, onDark = false }) {
  return (
    <div className={`text-[10px] font-medium uppercase tracking-[0.16em] ${onDark ? 'text-ondark' : 'text-mut'}`}>
      {children}
    </div>
  )
}
