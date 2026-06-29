import { useMemo, useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import CarCard from '../components/CarCard'
import CarModal from '../components/CarModal'
import Icon from '../components/Icon'
import { voitures, marques, salon, rdvMessage } from '../data'

export default function Voitures() {
  const [etat, setEtat] = useState('Tous')
  const [marque, setMarque] = useState('Toutes')
  const [selected, setSelected] = useState(null)
  const wa = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(rdvMessage)}`

  const liste = useMemo(
    () => voitures.filter((c) => (etat === 'Tous' || c.etat === etat) && (marque === 'Toutes' || c.marque === marque)),
    [etat, marque]
  )

  const Chip = ({ active, children, onClick }) => (
    <button onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${active ? 'border-orange bg-orange text-white' : 'border-ink/20 text-ink-700 hover:border-orange hover:text-orange-light'}`}>
      {children}
    </button>
  )

  return (
    <section className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Notre stock" title="Nos voitures" sub="Chaque véhicule est présenté avec ses informations détaillées. Cliquez pour voir la fiche complète." />

        {/* Filtres */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-widest text-ink-500">État :</span>
          {['Tous', 'Neuf', 'Occasion'].map((e) => <Chip key={e} active={etat === e} onClick={() => setEtat(e)}>{e}</Chip>)}
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-widest text-ink-500">Marque :</span>
          <Chip active={marque === 'Toutes'} onClick={() => setMarque('Toutes')}>Toutes</Chip>
          {marques.map((m) => <Chip key={m} active={marque === m} onClick={() => setMarque(m)}>{m}</Chip>)}
        </div>

        <p className="mb-6 text-sm text-ink-500">{liste.length} véhicule{liste.length > 1 ? 's' : ''} disponible{liste.length > 1 ? 's' : ''}</p>

        {liste.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {liste.map((c, i) => <CarCard key={`${c.marque}-${c.modele}`} car={c} index={i} onOpen={setSelected} />)}
          </div>
        ) : (
          <div className="rounded-3xl border border-ink/10 bg-cream-100 p-12 text-center">
            <p className="text-ink-500">Aucun véhicule pour ce filtre. Dites-nous ce que vous cherchez :</p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange mt-5"><Icon name="whatsapp" className="h-5 w-5" /> Nous écrire</a>
          </div>
        )}

        <div className="mt-16 overflow-hidden rounded-[2rem] border border-ink/10 bg-cream-100 p-10 text-center md:p-14">
          <h3 className="text-3xl font-extrabold uppercase text-ink md:text-4xl">Vous ne trouvez pas ?</h3>
          <p className="mx-auto mt-3 max-w-md text-ink-500">Dites-nous le modèle recherché : on l'importe pour vous sur commande.</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange mt-7"><Icon name="truck" className="h-5 w-5" /> Demander un modèle</a>
        </div>
      </div>

      <CarModal car={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
