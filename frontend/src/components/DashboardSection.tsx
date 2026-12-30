import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface DashboardSectionProps {
  title: string
  countLabel: string
  addTo: string
  addLabel?: string
  emptyTitle: string
  emptyText: string
  children?: ReactNode
  isEmpty: boolean
}

export function DashboardSection({
  title,
  countLabel,
  addTo,
  addLabel = 'Add New',
  emptyTitle,
  emptyText,
  children,
  isEmpty,
}: DashboardSectionProps) {
  return (
    <section className="provider-section">
      <div className="provider-section__header">
        <div>
          <h2>{title}</h2>
          <p>{countLabel}</p>
        </div>
        <Link to={addTo} className="btn btn--primary btn--large">
          {addLabel}
        </Link>
      </div>
      {isEmpty ? (
        <div className="empty-state empty-state--action">
          <h3>{emptyTitle}</h3>
          <p>{emptyText}</p>
          <Link to={addTo} className="btn btn--primary btn--large">
            {addLabel}
          </Link>
        </div>
      ) : (
        children
      )}
    </section>
  )
}
