import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryGrid } from '../components/CategoryGrid'
import { Hero } from '../components/Hero'
import { ListingGrid } from '../components/ListingGrid'
import { popularListings } from '../data/listings'
import type { SearchValues } from '../types/marketplace'

const emptySearch: SearchValues = {
  query: '',
  location: '',
}

export function HomePage() {
  const navigate = useNavigate()
  const [draftSearch, setDraftSearch] = useState<SearchValues>(emptySearch)

  function handleSearch(values: SearchValues) {
    const params = new URLSearchParams()
    if (values.query.trim()) {
      params.set('query', values.query.trim())
    }
    if (values.location.trim()) {
      params.set('location', values.location.trim())
    }
    const search = params.toString()
    navigate(search ? `/explore?${search}` : '/explore')
  }

  return (
    <>
      <Hero
        searchValues={draftSearch}
        onSearchChange={setDraftSearch}
        onSearchSubmit={handleSearch}
      />
      <CategoryGrid />
      <ListingGrid
        listings={popularListings}
        heading="Popular listings"
        description="Electricians, plumbers, chefs, Poojarigalu, tractors, JCBs, goods vehicles, and cars available nearby."
      />
    </>
  )
}
