import { PROOFS } from '../data'
import { Screen } from '../components/motion'
import Card, { Eyebrow } from '../components/Card'
import { PageHead } from '../components/Shell'
import { PhotoWidget } from '../components/widgets'
import Folder from '../components/Folder'

const PROJECTS = [
  { folder: 'silk',    name: 'Le livre',          sub: 'Chapitre 9 sur 14', stat: '64 %' },
  { folder: 'sequins', name: 'Identité visuelle', sub: 'Commencé la semaine dernière', stat: '30 %' },
  { folder: 'caviar',  name: 'Archives',          sub: 'Tout ce qui est fini', stat: '12 projets' },
]

export default function Creation() {
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Création" />
      <Eyebrow>Mes dossiers</Eyebrow>
      <div className="grid grid-cols-3 gap-3">
        {PROJECTS.map((p, i) => (
          <div key={p.name} className="group text-center">
            <Folder name={p.folder} w={100} h={78} i={i} className="mx-auto" />
            <div className="mt-2 text-[13px] font-medium leading-tight">{p.name}</div>
            <div className="mt-0.5 text-[10px] leading-tight text-mut">{p.sub}</div>
            <div className="mt-1 text-[12px] font-medium text-accent">{p.stat}</div>
          </div>
        ))}
      </div>
      <Eyebrow>Preuves</Eyebrow>
      <p className="text-[13px] text-mut">Les choses que tu as faites en doutant de pouvoir les faire.</p>
      {PROOFS.map((p) => (
        <Card key={p.date} tone={p.latest ? 'ink' : 'well'}
              className={`px-3.5 py-3 ${p.latest ? '!bg-accent' : ''}`}>
          <div className={`text-[14px] font-medium leading-snug ${p.latest ? 'text-cream' : 'text-ink'}`}>{p.text}</div>
          <div className={`mt-1 text-[11px] uppercase tracking-wide ${p.latest ? 'text-cream' : 'text-mut'}`}>{p.date}</div>
        </Card>
      ))}
      <Card tone="well" className="flex px-3.5 py-3">
        {[['14', 'preuves cette année'], ['3', 'projets terminés'], ['30', 'jours de suite']].map(([n, l], i) => (
          <div key={l} className={`flex-1 ${i ? 'border-l border-line pl-3.5' : ''}`}>
            <div className="text-[22px] font-medium leading-none">{n}</div>
            <div className="mt-1 text-[11px] text-mut">{l}</div>
          </div>
        ))}
      </Card>
      <PhotoWidget src="/widgets/shepassed.jpg" alt="She passed" h={70} caption="Elle a réussi" tilt={2} />
      <button className="mt-2 w-full rounded-full bg-ink py-3.5 text-[15px] font-medium text-cream shadow-ed">
        Noter une preuve
      </button>
    </Screen>
  )
}
