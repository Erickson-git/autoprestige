// ============================================================================
//  data.js — AutoPrestige. MODIFIEZ ICI (voitures, prix, contacts).
//  Images dans /public/assets. Prix d'exemple à remplacer par les vrais.
// ============================================================================

export const salon = {
  nom: 'AutoPrestige',
  slogan: 'Votre prochaine voiture vous attend',
  activite: 'Vente de voitures neuves & occasion',
  ville: 'Lomé, Togo',
  responsable: '',
  logoXofix: 'xofix-logo.png',

  telephone: '+228 90 00 00 00',
  whatsapp: '22890000000', // format international SANS le "+"
  email: '',
  adresse: 'Boulevard [À COMPLÉTER], Lomé',
  mapsQuery: 'Lomé Togo',

  horaires: [
    { jour: 'Lundi – Samedi', heures: '08h00 – 19h00' },
    { jour: 'Dimanche', heures: 'Sur rendez-vous' },
  ],

  reseaux: {
    instagram: '#',
    tiktok: '#',
    facebook: '#',
  },
}

export const rdvMessage = 'Bonjour AutoPrestige, je suis intéressé(e) par une de vos voitures.'

export const heroSlides = ['hero1.jpg', 'hero2.jpg', 'hero3.jpg']

export const atouts = [
  { icon: 'shield', titre: 'Véhicules vérifiés', desc: 'Chaque voiture est contrôlée avant la vente.' },
  { icon: 'tag', titre: 'Facilités de paiement', desc: 'Solutions de financement adaptées.' },
  { icon: 'gear', titre: 'Reprise possible', desc: 'Nous reprenons votre ancienne voiture.' },
  { icon: 'truck', titre: 'Livraison', desc: 'Livraison de votre véhicule à Lomé.' },
]

// Marques (filtres visuels)
export const marques = ['Toyota', 'Mercedes-Benz', 'BMW', 'Audi', 'Range Rover', 'Hyundai', 'Kia', 'Ford']

// --- Voitures (prix d'EXEMPLE à remplacer) ---
export const voitures = [
  { marque: 'Mercedes-Benz', modele: 'Classe C', image: 'car1.jpg', annee: 2020, km: '45 000 km', carburant: 'Essence', boite: 'Automatique', etat: 'Occasion', prix: '18 500 000 FCFA' },
  { marque: 'Toyota', modele: 'Land Cruiser', image: 'car4.jpg', annee: 2022, km: 'Neuf', carburant: 'Diesel', boite: 'Automatique', etat: 'Neuf', prix: '65 000 000 FCFA' },
  { marque: 'BMW', modele: 'Série 5', image: 'car2.jpg', annee: 2019, km: '60 000 km', carburant: 'Diesel', boite: 'Automatique', etat: 'Occasion', prix: '16 900 000 FCFA' },
  { marque: 'Range Rover', modele: 'Sport', image: 'car5.jpg', annee: 2019, km: '55 000 km', carburant: 'Diesel', boite: 'Automatique', etat: 'Occasion', prix: '38 000 000 FCFA' },
  { marque: 'Audi', modele: 'A4', image: 'car3.jpg', annee: 2020, km: '40 000 km', carburant: 'Essence', boite: 'Automatique', etat: 'Occasion', prix: '19 000 000 FCFA' },
  { marque: 'Toyota', modele: 'RAV4 Hybride', image: 'car9.jpg', annee: 2021, km: '30 000 km', carburant: 'Hybride', boite: 'Automatique', etat: 'Occasion', prix: '22 000 000 FCFA' },
  { marque: 'Ford', modele: 'Mustang GT', image: 'car6.jpg', annee: 2018, km: '35 000 km', carburant: 'Essence', boite: 'Automatique', etat: 'Occasion', prix: '28 000 000 FCFA' },
  { marque: 'Toyota', modele: 'Corolla', image: 'car7.jpg', annee: 2022, km: 'Neuf', carburant: 'Essence', boite: 'Automatique', etat: 'Neuf', prix: '14 500 000 FCFA' },
  { marque: 'Hyundai', modele: 'Tucson', image: 'car8.jpg', annee: 2021, km: '25 000 km', carburant: 'Essence', boite: 'Automatique', etat: 'Occasion', prix: '17 500 000 FCFA' },
  { marque: 'BMW', modele: 'Série 4 Coupé', image: 'car10.jpg', annee: 2020, km: '38 000 km', carburant: 'Essence', boite: 'Automatique', etat: 'Occasion', prix: '26 000 000 FCFA' },
]

export const services = [
  { titre: 'Vente neuf & occasion', icon: 'car', desc: 'Un large choix de véhicules vérifiés, prêts à rouler.' },
  { titre: 'Financement', icon: 'tag', desc: 'Des facilités de paiement pour concrétiser votre achat.' },
  { titre: 'Reprise de votre voiture', icon: 'gear', desc: 'Nous estimons et reprenons votre ancien véhicule.' },
  { titre: 'Importation sur commande', icon: 'truck', desc: 'Vous cherchez un modèle précis ? On l\'importe pour vous.' },
  { titre: 'Garantie & contrôle', icon: 'shield', desc: 'Véhicules contrôlés, en toute transparence.' },
  { titre: 'Livraison à Lomé', icon: 'mappin', desc: 'On vous livre votre voiture où vous voulez.' },
]

// --- Marketing ---
export const offre = {
  chip: 'Offre du moment',
  titre: 'Reprise + financement offerts ce mois-ci',
  texte: 'Achetez votre voiture chez AutoPrestige : nous reprenons votre ancien véhicule et étudions votre financement sans frais de dossier.',
  cta: 'Parler à un conseiller',
}

export const stats = [
  { n: 250, suffix: '+', l: 'Voitures vendues' },
  { n: 40, suffix: '+', l: 'En stock' },
  { n: 5, suffix: '/5', l: 'Satisfaction' },
  { n: 7, suffix: ' j/7', l: 'Disponibles' },
]

export const temoignages = [
  { nom: 'Komlan D.', role: 'Client', note: 5, texte: "Voiture impeccable, exactement comme décrite. Démarches simples et équipe honnête. Je recommande AutoPrestige." },
  { nom: 'Afi S.', role: 'Cliente', note: 5, texte: "Ils ont repris mon ancienne voiture et m'ont trouvé le SUV que je voulais. Service rapide et sérieux." },
  { nom: 'Yao M.', role: 'Client', note: 5, texte: "Bon accueil, prix corrects et financement bien expliqué. Livraison à domicile en prime. Parfait." },
]

export const apropos = {
  image: 'about.jpg',
  texte:
    "AutoPrestige est votre concessionnaire de confiance à Lomé : voitures neuves et d'occasion soigneusement sélectionnées et contrôlées. Notre mission : vous aider à trouver le véhicule idéal, au juste prix, avec un accompagnement complet — financement, reprise, importation et livraison.",
  chiffres: [
    { n: '100%', l: 'Véhicules vérifiés' },
    { n: 'Neuf', l: '& Occasion' },
    { n: '★★★★★', l: 'Avis clients' },
  ],
}
