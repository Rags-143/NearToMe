import { Link } from 'react-router-dom'
import type { Category } from '../types/marketplace'

interface CategoryCardProps {
  category: Category
}

function CategoryIcon({ categoryId }: { categoryId: Category['id'] }) {
  if (categoryId === 'people-skills') {
    return (
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <circle cx="12" cy="8" r="3.2" fill="currentColor" />
        <path
          d="M5.5 19.2c.8-3.4 3.3-5.2 6.5-5.2s5.7 1.8 6.5 5.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (categoryId === 'equipment-machinery') {
    return (
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
        <rect x="3" y="11" width="11" height="6" rx="1.5" fill="currentColor" />
        <rect x="8" y="7" width="6" height="4" rx="1" fill="currentColor" />
        <circle cx="7" cy="18" r="2.2" fill="currentColor" />
        <circle cx="16.5" cy="18.2" r="1.8" fill="currentColor" />
        <path d="M14 13h5.5L21 16" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path
        d="M4 14.5 6.2 10h11.2L20 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect x="3.5" y="14.2" width="17" height="4.2" rx="1.4" fill="currentColor" />
      <circle cx="7.5" cy="18.6" r="1.6" fill="currentColor" />
      <circle cx="16.5" cy="18.6" r="1.6" fill="currentColor" />
    </svg>
  )
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/categories/${category.id}`} className="category-card">
      <div className="category-card__icon">
        <CategoryIcon categoryId={category.id} />
      </div>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <div className="category-card__footer">
        <span>{category.listingCount}+ listings</span>
        <span className="text-link">Browse</span>
      </div>
    </Link>
  )
}
