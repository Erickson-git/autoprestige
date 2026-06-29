import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import Icon from '../components/Icon'
import { services, salon, rdvMessage } from '../data'

const etapes = [
  { n: '01', t: 'Choisissez', d: 'Parcourez le stock et repérez votre voiture.' },
  { n: '02', t: 'Contactez-nous', d: 'On répond à toutes vos questions sur WhatsApp.' },
  { n: '03', t: 'Financez / Reprenez', d: 'Facilités de paiement et reprise de votre ancien véhicule.' },
  { n: '04', t: 'Roulez', d: 'On vous livre votre voiture à Lomé.' },
]

export default function Services() {
  const wa = `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(rdvMessage)}`
  return (
    <section className="px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Nos services" title="On s'occupe de tout" sub="De la sélection à la livraison, un accompagnement complet et transparent." />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div key={s.titre} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: i * 0.05 }}
              className="card p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/15 text-orange-light"><Icon name={s.icon} className="h-6 w-6" /></span>
              <h3 className="mt-4 text-xl font-bold text-ink">{s.titre}</h3>
              <p className="mt-2 text-sm text-ink-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Étapes */}
        <h3 className="mt-20 text-center text-3xl font-extrabold uppercase text-ink">Comment ça marche</h3>
        <div className="gold-rule mt-5" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {etapes.map((e, i) => (
            <motion.div key={e.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-3xl border border-ink/10 bg-cream-100 p-6">
              <span className="text-5xl font-extrabold text-orange/30">{e.n}</span>
              <h4 className="mt-2 text-lg font-bold text-ink">{e.t}</h4>
              <p className="mt-1 text-sm text-ink-500">{e.d}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-[2rem] bg-cream-100 p-10 text-center md:p-14" style={{ backgroundImage: 'linear-gradient(120deg,#15171c,#1e222a)' }}>
          <h3 className="text-3xl font-extrabold uppercase text-ink md:text-4xl">Une question ?</h3>
          <p className="mx-auto mt-3 max-w-md text-ink-500">Notre équipe vous répond rapidement sur WhatsApp.</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-orange mt-7"><Icon name="whatsapp" className="h-5 w-5" /> Discuter avec un conseiller</a>
        </div>
      </div>
    </section>
  )
}
