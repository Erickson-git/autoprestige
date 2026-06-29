import { motion } from 'framer-motion'
import Photo from './Photo'
import Icon from './Icon'
import { salon } from '../data'

export default function CarCard({ car, index = 0, onOpen }) {
  const wa = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(`Bonjour AutoPrestige, je suis intéressé(e) par la ${car.marque} ${car.modele} (${car.annee}) à ${car.prix}.`)}`
  const neuf = car.etat === 'Neuf'

  const specs = [
    { ico: 'calendar', v: car.annee },
    { ico: 'gauge', v: car.km },
    { ico: 'fuel', v: car.carburant },
    { ico: 'gear', v: car.boite },
  ]

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-cream-100 shadow-card transition-all hover:-translate-y-1 hover:border-orange/40 hover:shadow-glow"
    >
      <button onClick={() => onOpen?.(car)} className="relative block aspect-[16/10] overflow-hidden text-left">
        <Photo name={car.image} alt={`${car.marque} ${car.modele}`} className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/80 via-transparent to-transparent" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${neuf ? 'bg-orange text-white' : 'bg-cream-300 text-ink'}`}>{car.etat}</span>
        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-cream/85 px-3 py-1 text-xs font-semibold text-ink opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          <Icon name="arrow" className="h-3.5 w-3.5 text-orange-light" /> Détails
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-light">{car.marque}</p>
        <h3 className="text-xl font-bold text-ink">{car.modele}</h3>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-500">
          {specs.map((s) => (
            <span key={s.ico} className="flex items-center gap-1.5">
              <Icon name={s.ico} className="h-4 w-4 text-ink-700" /> {s.v}
            </span>
          ))}
        </div>

        <p className="mt-4 text-2xl font-extrabold text-ink">{car.prix}</p>

        <div className="mt-4 flex gap-2">
          <button onClick={() => onOpen?.(car)} className="btn-ghost flex-1 !px-3 !py-2.5 !text-xs">Détails</button>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange flex-1 !px-3 !py-2.5 !text-xs"><Icon name="whatsapp" className="h-4 w-4" /> Contact</a>
        </div>
      </div>
    </motion.article>
  )
}
