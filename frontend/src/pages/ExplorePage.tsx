import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ExploreFilters } from '../components/ExploreFilters'
import { ListingResults } from '../components/ListingResults'
import { SampleBanner } from '../components/SampleBanner'
import { useAuth } from '../context/useAuth'
import type { ListingFilters } from '../types/marketplace'
import { filterListings, isCategoryId, isSortOption } from '../utils/listings'
import { isSkillId } from '../utils/skills'
import { isOfferTypeFilter, isVehicleTypeId } from '../utils/transport'

function filtersFromParams(params: URLSearchParams): ListingFilters {
  const categoryParam = params.get('category') ?? 'all'
  const sortParam = params.get('sort') ?? 'distance-asc'
  const skillParam = params.get('skill') ?? ''
  const offerParam = params.get('offer') ?? 'all'
  const vehicleTypeParam = params.get('vehicleType') ?? ''

  return {
    query: params.get('query') ?? '',
    location: params.get('location') ?? '',
    categoryId: isCategoryId(categoryParam) ? categoryParam : 'all',
    skillId: isSkillId(skillParam) ? skillParam : '',
    sort: isSortOption(sortParam) ? sortParam : 'distance-asc',
    offerType: isOfferTypeFilter(offerParam) ? offerParam : 'all',
    vehicleTypeId: isVehicleTypeId(vehicleTypeParam) ? vehicleTypeParam : '',
    minPrice: params.get('minPrice') ?? '',
    maxPrice: params.get('maxPrice') ?? '',
    availability: params.get('availability') ?? '',
  }
}

export function ExplorePage() {
  const { catalogueListings } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(
    () => filtersFromParams(searchParams),
    [searchParams],
  )
  const results = useMemo(
    () => filterListings(filters, catalogueListings),
    [catalogueListings, filters],
  )

  function updateFilters(nextFilters: ListingFilters) {
    const params = new URLSearchParams()
    if (nextFilters.query.trim()) {
      params.set('query', nextFilters.query.trim())
    }
    if (nextFilters.location.trim()) {
      params.set('location', nextFilters.location.trim())
    }
    if (nextFilters.categoryId !== 'all') {
      params.set('category', nextFilters.categoryId)
    }
    if (nextFilters.skillId) {
      params.set('skill', nextFilters.skillId)
    }
    if (nextFilters.sort !== 'distance-asc') {
      params.set('sort', nextFilters.sort)
    }
    if (nextFilters.offerType !== 'all') {
      params.set('offer', nextFilters.offerType)
    }
    if (nextFilters.vehicleTypeId) {
      params.set('vehicleType', nextFilters.vehicleTypeId)
    }
    if (nextFilters.minPrice.trim()) {
      params.set('minPrice', nextFilters.minPrice.trim())
    }
    if (nextFilters.maxPrice.trim()) {
      params.set('maxPrice', nextFilters.maxPrice.trim())
    }
    if (nextFilters.availability.trim()) {
      params.set('availability', nextFilters.availability.trim())
    }
    setSearchParams(params, { replace: true })
  }

  return (
    <section className="section section--muted inner-page">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Marketplace</p>
          <h1>Explore Services</h1>
          <p>
            Search sample listings by skill, service name, village or town,
            category, price, and distance. Driver and vehicle searches can be
            limited to Only Driver, Only Vehicle, or Vehicle with Driver.
          </p>
        </div>
        <SampleBanner />
        <ExploreFilters filters={filters} onChange={updateFilters} />
        <p className="results-count">
          {`${results.length} sample listing${
            results.length === 1 ? '' : 's'
          } found`}
        </p>
        <ListingResults listings={results} />
      </div>
    </section>
  )
}
