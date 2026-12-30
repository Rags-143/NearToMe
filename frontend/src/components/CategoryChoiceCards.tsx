import { publicAsset } from '../utils/publicAsset'

export interface CategoryChoice {
  id: string
  name: string
  iconSrc: string
  description?: string
}

interface CategoryChoiceCardsProps {
  legend: string
  hint?: string
  items: CategoryChoice[]
  selectedIds: string[]
  multiple?: boolean
  error?: string
  onChange: (selectedIds: string[]) => void
}

export function CategoryChoiceCards({
  legend,
  hint,
  items,
  selectedIds,
  multiple = false,
  error,
  onChange,
}: CategoryChoiceCardsProps) {
  function toggle(id: string) {
    if (multiple) {
      onChange(
        selectedIds.includes(id)
          ? selectedIds.filter((item) => item !== id)
          : [...selectedIds, id],
      )
      return
    }
    onChange(selectedIds.includes(id) ? [] : [id])
  }

  return (
    <fieldset className="choice-cards">
      <legend>{legend}</legend>
      {hint ? <p className="form-field__hint">{hint}</p> : null}
      <div className="choice-cards__grid">
        {items.map((item) => {
          const selected = selectedIds.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              className={`choice-card${selected ? ' choice-card--selected' : ''}`}
              aria-pressed={selected}
              onClick={() => toggle(item.id)}
            >
              <img src={publicAsset(item.iconSrc)} alt="" />
              <span>{item.name}</span>
              {item.description ? <small>{item.description}</small> : null}
            </button>
          )
        })}
      </div>
      {error ? (
        <span className="form-field__error" role="alert">
          {error}
        </span>
      ) : null}
    </fieldset>
  )
}
