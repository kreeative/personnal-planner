import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { EASE } from './motion'

/**
 * One of her folders, standing up off the page and turning into place.
 * Framer owns the whole transform, perspective included, or the 3D flattens out.
 */
const REST = { opacity: 1, rotateY: -9, rotateX: 4, y: 0, scale: 1, transformPerspective: 560 }
const FROM = { opacity: 0, rotateY: -24, rotateX: 9, y: 10, scale: 1, transformPerspective: 560 }
const LIFT = { rotateY: -2, rotateX: 1, y: -3, scale: 1.05, transformPerspective: 560 }

export default function Folder({ name, w = 46, h = 36, i = 0, className = '' }) {
  const still = useReducedMotion()
  return (
    <motion.img
      src={`/folders/${name}.png`}
      alt=""
      width={w}
      height={h}
      className={`folder-3d block object-contain ${className}`}
      style={{ width: w, height: h }}
      initial={still ? REST : FROM}
      animate={REST}
      whileHover={still ? undefined : LIFT}
      transition={{ duration: 0.62, delay: i * 0.055, ease: EASE }}
    />
  )
}

/** The swipeable strip of all nine on the home screen. */
export function FolderDock({ sections }) {
  return (
    <div className="relative">
      <div className="no-bar flex gap-[7px] overflow-x-auto py-1">
        {sections.map((s, i) => (
          <Link key={s.key} to={s.to} className="w-[42px] shrink-0 text-center">
            <Folder name={s.folder} w={42} h={33} i={i} className="mx-auto" />
            <div className="mt-[3px] truncate text-[8px] text-mut">{s.label}</div>
          </Link>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[30px] bg-gradient-to-r from-transparent to-cream" />
    </div>
  )
}
