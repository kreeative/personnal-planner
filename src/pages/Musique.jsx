import { PLAYLIST } from '../data'
import { Screen } from '../components/motion'
import { PageHead } from '../components/Shell'
import { Affirmation, Player } from '../components/widgets'
import { Eyebrow } from '../components/Card'

export default function Musique() {
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Musique" />
      <Player />
      <Eyebrow>À suivre</Eyebrow>
      {PLAYLIST.next.map((t) => (
        <div key={t.n} className="flex items-center gap-3 py-1">
          <span className="w-4 text-[12px] text-accent">{t.n}</span>
          <span>
            <span className="block text-[14px] font-medium leading-tight">{t.title}</span>
            <span className="block text-[11px] text-mut">{t.artist}</span>
          </span>
        </div>
      ))}
      <Affirmation src="/widgets/gradesheet.jpg" alt="" h={58} />
      <a
        href={PLAYLIST.url || undefined}
        target={PLAYLIST.url ? '_blank' : undefined}
        rel="noreferrer"
        aria-disabled={!PLAYLIST.url}
        className={`mt-2 block w-full rounded-full py-3.5 text-center text-[15px] font-medium shadow-ed
          ${PLAYLIST.url ? 'bg-ink text-cream' : 'cursor-not-allowed bg-ink/40 text-cream/70'}`}
      >
        Ouvrir la playlist
      </a>
      {!PLAYLIST.url && (
        <p className="text-center text-[11px] text-mut">Ajoute le lien de la playlist dans data.js pour activer ce bouton.</p>
      )}
    </Screen>
  )
}
