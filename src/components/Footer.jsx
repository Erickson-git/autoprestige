import { Link } from 'react-router-dom'
import { salon } from '../data'

export default function Footer() {
  const annee = new Date().getFullYear()
  const logo = `${import.meta.env.BASE_URL}assets/${salon.logoXofix}`

  return (
    <footer className="border-t border-ink/10 bg-cream-100 px-5 pt-14 text-ink-500">
      <div className="mx-auto grid max-w-6xl gap-8 pb-10 sm:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-2xl font-extrabold uppercase tracking-tight text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange to-orange-deep text-sm font-extrabold text-white">A</span>
            Auto<span className="text-orange">Prestige</span>
          </p>
          <p className="mt-3 text-sm">{salon.activite}</p>
          <p className="text-sm">{salon.adresse}</p>
          <p className="mt-2 text-sm text-orange-light">Neuf &amp; Occasion · Lomé</p>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-luxe text-orange-light">Navigation</p>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/" className="hover:text-ink">Accueil</Link></li>
            <li><Link to="/voitures" className="hover:text-ink">Voitures</Link></li>
            <li><Link to="/services" className="hover:text-ink">Services</Link></li>
            <li><Link to="/a-propos" className="hover:text-ink">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-ink">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs uppercase tracking-luxe text-orange-light">Contact</p>
          <p className="text-sm">{salon.telephone}</p>
          <p className="text-sm">{salon.horaires[0].jour} · {salon.horaires[0].heures}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            <a href={salon.reseaux.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Instagram</a>
            <a href={salon.reseaux.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Facebook</a>
            <a href={salon.reseaux.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-ink">TikTok</a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-ink/10 py-6 text-center sm:flex-row">
        <p className="text-xs uppercase tracking-luxe text-ink-500/70">© {annee} AutoPrestige</p>
        <span className="flex items-center gap-2 text-xs uppercase tracking-luxe text-ink-500">
          Réalisé par
          <img src={logo} alt="XOFIX" className="h-5 w-auto opacity-80" onError={(e) => (e.currentTarget.style.display = 'none')} />
          <span className="font-semibold text-ink-700">XOFIX</span>
        </span>
      </div>
    </footer>
  )
}
