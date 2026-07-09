import React from 'react'
import { STATUT_LABELS, PRIORITE_LABELS } from '../utils.js'

export function StatutBadge({ value }) {
  return <span className={`badge badge-${value}`}>{STATUT_LABELS[value] || value}</span>
}

export function PrioriteBadge({ value }) {
  return <span className={`badge badge-${value}`}>{PRIORITE_LABELS[value] || value}</span>
}
