import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import Photo from './Photo'
import Icon from './Icon'
import { salon } from '../data'

export default function CarModal({ car, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = car ? 'hidden' : ''
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [car, onClose])

  const specs = car ? [
    { ico: 'tag', l: 'État', v: car.etat },
    { ico: 'calendar', l: 'Année', v: car.annee },
    { ico: 'gauge', l: 'Kilométrage', v: car.km },
    { ico: 'fuel', l: 'Carburant', v: car.carburant },
    { ico: 'gear', l: 'Boîte', v: car.boite },
    { ico: 'car', l: 'Marque', v: car.marque },
  ] : []

  const wa = car ? `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(`Bonjour AutoPrestige, je suis intéressé(e) par la ${car.marque} ${car.modele} (${car.annee}) à ${car.prix}.`)}` : '#'

  return (
    <AnimatePresence>
      {car && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden overflow-y-auto rounded-3xl border border-ink/15 bg-cream-100 shadow-soft"
          >
            <button onClick={onClose} aria-label="Fermer" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-cream/80 text-ink backdrop-blur transition-colors hover:bg-orange hover:text-white">
              <Icon name="close" className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Photo name={car.image} alt={`${car.marque} ${car.modele}`} className="h-full w-full object-cover" />
              <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase ${car.etat === 'Neuf' ? 'bg-orange text-white' : 'bg-cream-300 text-ink'}`}>{car.etat}</span>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-light">{car.marque}</p>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className="text-3xl font-extrabold text-ink md:text-4xl">{car.modele}</h2>
                <p className="text-3xl font-extrabold text-grad-orange">{car.prix}</p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {specs.map((s) => (
                  <div key={s.l} className="rounded-2xl border border-ink/10 bg-cream-200 p-4">
                    <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-ink-500">
                      <Icon name={s.ico} className="h-4 w-4 text-orange-light" /> {s.l}
                    </span>
                    <p className="mt-1 font-semibold text-ink">{s.v}</p>
                  </div>
                ))}
              </div>

              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange mt-7 w-full">
                <Icon name="whatsapp" className="h-5 w-5" /> Cette voiture m'intéresse
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
