import { Link, useParams } from 'react-router-dom'
import { ListingResults } from '../components/ListingResults'
import { SampleBanner } from '../components/SampleBanner'
import { useAuth } from '../context/useAuth'
import { skills } from '../data/skills'
import { getCategoryById, getListingsByCategory } from '../utils/listings'
import { NotFoundPage } from './NotFoundPage'

export function CategoryPage() {
  const { categoryId = '' } = useParams()
  const { catalogueListings } = useAuth()
  const category = getCategoryById(categoryId)

  if (!category) {
    return <NotFoundPage />
  }

  const categoryListings = getListingsByCategory(category.id, catalogueListings)

  return (
    <section className="section section--muted inner-page">
      <div className="container">
        <p className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/explore">Explore Services</Link>
          <span>/</span>
          <span>{category.name}</span>
        </p>
        <div className="section__header">
          <p className="section__eyebrow">Category listings</p>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
        <SampleBanner />
        {category.id === 'vehicles-transportation' ? (
          <div className="skill-chip-row">
            <Link to="/explore?offer=driver-only" className="skill-chip">
              Only Driver
            </Link>
            <Link to="/explore?offer=vehicle-only" className="skill-chip">
              Only Vehicle
            </Link>
            <Link to="/explore?offer=vehicle-with-driver" className="skill-chip">
              Vehicle with Driver
            </Link>
          </div>
        ) : null}
        {category.id === 'people-skills' ? (
          <div className="skill-chip-row">
            {skills.map((skill) => (
              <Link
                key={skill.id}
                to={`/explore?category=people-skills&skill=${skill.id}`}
                className="skill-chip"
              >
                {skill.name}
              </Link>
            ))}
          </div>
        ) : null}
        <p className="results-count">
          {`${categoryListings.length} sample listing${
            categoryListings.length === 1 ? '' : 's'
          } in this category`}
        </p>
        <ListingResults listings={categoryListings} />
      </div>
    </section>
  )
}
