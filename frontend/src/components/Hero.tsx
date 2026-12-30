import { SearchBar } from './SearchBar'
import type { SearchValues } from '../types/marketplace'

interface HeroProps {
  searchValues: SearchValues
  onSearchChange: (values: SearchValues) => void
  onSearchSubmit: (values: SearchValues) => void
}

export function Hero({
  searchValues,
  onSearchChange,
  onSearchSubmit,
}: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <p className="hero__eyebrow">Find People, Equipment and Vehicles Near You.</p>
        <h1 id="hero-heading">Find Everything You Need, Near You.</h1>
        <p className="hero__lead">
          Search trusted local providers across India for skilled people, farm
          and construction equipment, and transport on demand.
        </p>
        <SearchBar
          values={searchValues}
          onChange={onSearchChange}
          onSubmit={onSearchSubmit}
        />
        <ul className="hero__highlights">
          <li>Local providers</li>
          <li>Village to city coverage</li>
          <li>People, machines and vehicles</li>
        </ul>
      </div>
    </section>
  )
}
