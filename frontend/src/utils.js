export const STATUT_LABELS = {
  en_cours: 'En cours',
  resolue: 'Résolue',
  fermee: 'Fermée',
}

export const PRIORITE_LABELS = {
  basse: 'Basse',
  normale: 'Normale',
  haute: 'Haute',
  urgente: 'Urgente',
}

export const ROLE_LABELS = {
  citoyen: 'Citoyen',
  employe: 'Employé',
  responsable: 'Responsable',
  administrateur: 'Administrateur',
}

export const CATEGORIE_TYPE_LABELS = {
  mairie: 'Mairie',
  entreprise: 'Entreprise',
  service_public: 'Service Public',
  environnement: 'Environnement',
  securite: 'Sécurité',
  autre: 'Autre',
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

export function truncate(str, len) {
  if (!str) return ''
  return str.length > len ? str.slice(0, len) + '…' : str
}
