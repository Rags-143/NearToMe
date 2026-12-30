import { categories } from '../data/categories'
import { CategoryCard } from './CategoryCard'

export function CategoryGrid() {
  return (
    <section className="section" id="categories" aria-labelledby="categories-heading">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Browse by need</p>
          <h2 id="categories-heading">Main categories</h2>
          <p>
            Start with people and skills, equipment and machinery, or vehicles
            and transportation.
          </p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
