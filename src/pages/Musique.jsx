import { motion } from 'framer-motion'
import { PLAYLISTS } from '../data'
import { Screen, stagger, rise } from '../components/motion'
import { PageHead } from '../components/Shell'
import { PhotoWidget, Player } from '../components/widgets'
import Card, { Eyebrow } from '../components/Card'

export default function Musique() {
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Musique" />
      <Player />

      <Eyebrow>Mes playlists</Eyebrow>
      <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-2">
        {PLAYLISTS.map((pl) => (
          <motion.a
            key={pl.id}
            variants={rise}
            href={pl.url}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.985 }}
            className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Card className="flex items-center gap-3 p-3 transition-shadow hover:shadow-e2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cocoa">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#FBF3EF"
                     strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18V6l10-2v12" />
                  <circle cx="6.5" cy="18" r="2.5" />
                  <circle cx="16.5" cy="16" r="2.5" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-medium leading-tight">{pl.title}</span>
                <span className="block text-[11px] text-mut">{pl.count} titres &middot; Apple Music</span>
              </span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#CF1A7A"
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </Card>
          </motion.a>
        ))}
      </motion.div>

      <PhotoWidget src="/widgets/gradesheet.jpg" alt="Relevé de notes" h={56} caption="100, 100, 99, 99" tilt={-1.6} />
    </Screen>
  )
}
