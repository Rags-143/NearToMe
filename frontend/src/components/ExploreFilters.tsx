import { categories } from '../data/categories'
import { skills } from '../data/skills'
import type { CategoryId, ListingFilters, SortOption } from '../types/marketplace'
import { vehicleTypes } from '../types/transport'
import { isCategoryId, isSortOption } from '../utils/listings'
import { isSkillId } from '../utils/skills'
import { isVehicleTypeId } from '../utils/transport'

interface ExploreFiltersProps {
  filters: ListingFilters
  onChange: (filters: ListingFilters) => void
}

export function ExploreFilters({ filters, onChange }: ExploreFiltersProps) {
  const showSkillFilter =
    filters.categoryId === 'all' || filters.categoryId === 'people-skills'

  return (
    <form
      className="explore-filters"
      onSubmit={(event) => event.preventDefault()}
    >
      <fieldset className="offer-type-picker">
        <legend>Transport search</legend>
        <label>
          <input
            type="radio"
            name="offer-type"
            checked={filters.offerType === 'all'}
            onChange={() => onChange({ ...filters, offerType: 'all' })}
          />
          All listings
        </label>
        <label>
          <input
            type="radio"
            name="offer-type"
            checked={filters.offerType === 'driver-only'}
            onChange={() => onChange({ ...filters, offerType: 'driver-only' })}
          />
          Only Driver
        </label>
        <label>
          <input
            type="radio"
            name="offer-type"
            checked={filters.offerType === 'vehicle-only'}
            onChange={() => onChange({ ...filters, offerType: 'vehicle-only' })}
          />
          Only Vehicle
        </label>
        <label>
          <input
            type="radio"
            name="offer-type"
            checked={filters.offerType === 'vehicle-with-driver'}
            onChange={() =>
              onChange({ ...filters, offerType: 'vehicle-with-driver' })
            }
          />
          Vehicle with Driver
        </label>
      </fieldset>

      <label className="explore-filters__field">
        <span>Search by skill or service</span>
        <input
          type="search"
          value={filters.query}
          placeholder="Plumber, chef, poojari, veeragase"
          onChange={(event) =>
            onChange({ ...filters, query: event.target.value })
          }
        />
      </label>

      <label className="explore-filters__field">
        <span>Location</span>
        <input
          type="text"
          value={filters.location}
          placeholder="Village, town or PIN code"
          onChange={(event) =>
            onChange({ ...filters, location: event.target.value })
          }
        />
      </label>

      <label className="explore-filters__field">
        <span>Category</span>
        <select
          value={filters.categoryId}
          onChange={(event) => {
            const value = event.target.value
            const categoryId: CategoryId | 'all' = isCategoryId(value)
              ? value
              : 'all'
            onChange({
              ...filters,
              categoryId,
              skillId:
                categoryId === 'equipment-machinery' ||
                categoryId === 'vehicles-transportation'
                  ? ''
                  : filters.skillId,
            })
          }}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      {showSkillFilter ? (
        <label className="explore-filters__field">
          <span>Skill</span>
          <select
            value={filters.skillId}
            onChange={(event) => {
              const value = event.target.value
              onChange({
                ...filters,
                skillId: isSkillId(value) ? value : '',
              })
            }}
          >
            <option value="">All skills</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <label className="explore-filters__field">
        <span>Vehicle type</span>
        <select
          value={filters.vehicleTypeId}
          onChange={(event) => {
            const value = event.target.value
            onChange({
              ...filters,
              vehicleTypeId: isVehicleTypeId(value) ? value : '',
            })
          }}
        >
          <option value="">All vehicle types</option>
          {vehicleTypes.map((vehicleType) => (
            <option key={vehicleType.id} value={vehicleType.id}>
              {vehicleType.name}
            </option>
          ))}
        </select>
      </label>

      <label className="explore-filters__field">
        <span>Minimum price</span>
        <input
          type="number"
          min="0"
          value={filters.minPrice}
          placeholder="0"
          onChange={(event) =>
            onChange({ ...filters, minPrice: event.target.value })
          }
        />
      </label>

      <label className="explore-filters__field">
        <span>Maximum price</span>
        <input
          type="number"
          min="0"
          value={filters.maxPrice}
          placeholder="Any"
          onChange={(event) =>
            onChange({ ...filters, maxPrice: event.target.value })
          }
        />
      </label>

      <label className="explore-filters__field">
        <span>Availability</span>
        <select
          value={filters.availability}
          onChange={(event) =>
            onChange({ ...filters, availability: event.target.value })
          }
        >
          <option value="">Any availability</option>
          <option value="today">Available today</option>
          <option value="tomorrow">Available tomorrow</option>
          <option value="week">Available this week</option>
        </select>
      </label>

      <label className="explore-filters__field">
        <span>Sort by price or distance</span>
        <select
          value={filters.sort}
          onChange={(event) => {
            const value = event.target.value
            const sort: SortOption = isSortOption(value) ? value : 'distance-asc'
            onChange({ ...filters, sort })
          }}
        >
          <option value="distance-asc">Distance: nearest first</option>
          <option value="distance-desc">Distance: farthest first</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
    </form>
  )
}
