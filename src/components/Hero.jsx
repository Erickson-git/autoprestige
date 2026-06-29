import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { salon, rdvMessage, heroSlides, voitures } from '../data'
import Photo from './Photo'
import Icon from './Icon'

export default function Hero() {
  const [i, setI] = useState(0)
  const wa = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(rdvMessage)}`

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % heroSlides.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="relative h-[94vh] min-h-[600px] w-full overflow-hidden bg-cream">
      <AnimatePresence mode="popLayout">
        <motion.div key={i} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4, ease: 'easeInOut' }} className="absolute inset-0">
          <Photo name={heroSlides[i]} alt="AutoPrestige" className="h-full w-full object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-cream/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-5">
        <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="chip mb-6 w-max">
          <span className="h-1.5 w-1.5 rounded-full bg-orange" /> Neuf &amp; Occasion · {salon.ville}
        </motion.span>

        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }}
          className="max-w-3xl text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-ink md:text-7xl lg:text-8xl">
          Trouvez la voiture <span className="text-grad-orange">de vos rêves</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-5 max-w-xl text-lg text-ink-700">
          {salon.nom} — des véhicules vérifiés, des infos transparentes et un accompagnement complet :
          financement, reprise, importation et livraison à Lomé.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center gap-4">
          <Link to="/voitures" className="btn-orange"><Icon name="car" className="h-5 w-5" /> Voir les voitures</Link>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light"><Icon name="whatsapp" className="h-5 w-5" /> Nous contacter</a>
        </motion.div>

        {/* Carte specs flottante */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-3">
          {[
            { ico: 'car', t: `${voitures.length}+ modèles` },
            { ico: 'shield', t: 'Véhicules vérifiés' },
            { ico: 'tag', t: 'Financement' },
          ].map((s) => (
            <div key={s.t} className="flex items-center gap-2 rounded-full border border-ink/15 bg-cream-100/80 px-4 py-2 text-sm text-ink-700 backdrop-blur">
              <Icon name={s.ico} className="h-4 w-4 text-orange-light" /> {s.t}
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`Image ${k + 1}`}
            className={`h-1.5 rounded-full transition-all ${k === i ? 'w-7 bg-orange' : 'w-1.5 bg-ink/30'}`} />
        ))}
      </div>
    </header>
  )
}
