import type { FormEvent } from 'react'
import type { SearchValues } from '../types/marketplace'

interface SearchBarProps {
  values: SearchValues
  onChange: (values: SearchValues) => void
  onSubmit: (values: SearchValues) => void
}

export function SearchBar({ values, onChange, onSubmit }: SearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label className="search-bar__field">
        <span className="search-bar__label">What do you need?</span>
        <input
          type="search"
          name="query"
          placeholder="Plumber, chef, catering, architect"
          value={values.query}
          onChange={(event) =>
            onChange({ ...values, query: event.target.value })
          }
          autoComplete="off"
        />
      </label>

      <label className="search-bar__field">
        <span className="search-bar__label">Where?</span>
        <input
          type="text"
          name="location"
          placeholder="Village, town or PIN code"
          value={values.location}
          onChange={(event) =>
            onChange({ ...values, location: event.target.value })
          }
          autoComplete="postal-code"
        />
      </label>

      <button type="submit" className="btn btn--primary search-bar__submit">
        Search
      </button>
    </form>
  )
}
