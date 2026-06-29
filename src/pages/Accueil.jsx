import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import SectionHeader from '../components/SectionHeader'
import CarCard from '../components/CarCard'
import CarModal from '../components/CarModal'
import OfferBand from '../components/OfferBand'
import Testimonials from '../components/Testimonials'
import Stats from '../components/Stats'
import Photo from '../components/Photo'
import Icon from '../components/Icon'
import { voitures, marques, services, atouts, apropos, salon, rdvMessage } from '../data'

export default function Accueil() {
  const [selected, setSelected] = useState(null)
  const wa = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(rdvMessage)}`

  return (
    <>
      <Hero />

      {/* Atouts */}
      <section className="border-y border-ink/10 bg-cream-100 px-5 py-10">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {atouts.map((a) => (
            <div key={a.titre} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-orange-light"><Icon name={a.icon} className="h-6 w-6" /></span>
              <div>
                <h5 className="font-bold text-ink">{a.titre}</h5>
                <p className="text-sm text-ink-500">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Voitures en vedette */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="À la une" title="Voitures en vedette" sub="Un aperçu de notre stock — cliquez pour la fiche complète." />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {voitures.slice(0, 6).map((c, i) => <CarCard key={`${c.marque}-${c.modele}`} car={c} index={i} onOpen={setSelected} />)}
          </div>
          <div className="mt-12 text-center">
            <Link to="/voitures" className="btn-orange">Voir tout le stock <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* Marques */}
      <section className="border-y border-ink/10 bg-cream-100 px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
          <span className="text-xs uppercase tracking-luxe text-ink-500">Nos marques :</span>
          {marques.map((m) => <span key={m} className="text-lg font-bold uppercase tracking-tight text-ink-700">{m}</span>)}
        </div>
      </section>

      <OfferBand />

      {/* Services preview */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Nos services" title="Bien plus qu'un vendeur" sub="On vous accompagne de A à Z." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.div key={s.titre} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
                className="card p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/15 text-orange-light"><Icon name={s.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 text-xl font-bold text-ink">{s.titre}</h3>
                <p className="mt-2 text-sm text-ink-500">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <Testimonials />

      {/* À propos teaser */}
      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-orange/30 to-gold/10 blur-xl" />
            <div className="overflow-hidden rounded-[2rem] shadow-soft">
              <Photo name={apropos.image} alt="AutoPrestige" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">À propos</p>
            <h2 className="text-4xl font-extrabold uppercase text-ink md:text-5xl">Le bon choix, <span className="text-grad-orange">en confiance</span></h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-700">{apropos.texte}</p>
            <Link to="/a-propos" className="btn-ghost mt-7">En savoir plus <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 text-center">
        <h2 className="text-4xl font-extrabold uppercase text-ink md:text-6xl">Prêt à prendre le volant ?</h2>
        <p className="mx-auto mt-4 max-w-md text-ink-500">Contactez-nous : on trouve la voiture qu'il vous faut.</p>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange mt-8"><Icon name="whatsapp" className="h-5 w-5" /> Nous contacter</a>
      </section>

      <CarModal car={selected} onClose={() => setSelected(null)} />
    </>
  )
}
