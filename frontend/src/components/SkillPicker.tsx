import { useMemo, useState } from 'react'
import { filterSkillGroups, getSkillById } from '../utils/skills'

interface SkillPickerProps {
  selectedIds: string[]
  onChange: (skillIds: string[]) => void
  error?: string
  lockedIds?: string[]
}

export function SkillPicker({
  selectedIds,
  onChange,
  error,
  lockedIds = [],
}: SkillPickerProps) {
  const [query, setQuery] = useState('')
  const groups = useMemo(() => filterSkillGroups(query), [query])

  function toggleSkill(skillId: string) {
    if (lockedIds.includes(skillId) && selectedIds.includes(skillId)) {
      return
    }
    onChange(
      selectedIds.includes(skillId)
        ? selectedIds.filter((id) => id !== skillId)
        : [...selectedIds, skillId],
    )
  }

  return (
    <fieldset className="skill-picker">
      <legend>Skills</legend>
      <p className="form-field__hint">
        Optional at registration. You can add skills, vehicles, and equipment
        later from the provider dashboard. Driving skills require a licence
        upload.
      </p>
      <label className="form-field" htmlFor="skill-search">
        <span className="form-field__label">Search skills</span>
        <input
          id="skill-search"
          type="search"
          value={query}
          placeholder="Plumber, chef, poojari, architect"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {selectedIds.length > 0 ? (
        <p className="skill-picker__selected">
          {`${selectedIds.length} skill${selectedIds.length === 1 ? '' : 's'} selected: ${selectedIds
            .map((id) => getSkillById(id)?.name ?? id)
            .join(', ')}`}
        </p>
      ) : null}
      {groups.length === 0 ? (
        <p className="empty-state">No skills match that search.</p>
      ) : (
        groups.map((group) => (
          <div key={group.id} className="skill-picker__group">
            <h3>{group.name}</h3>
            <p>{group.description}</p>
            <div className="skill-picker__options">
              {group.skills.map((skill) => {
                const checked = selectedIds.includes(skill.id)
                const locked = lockedIds.includes(skill.id)
                return (
                  <label key={skill.id} className="skill-picker__option">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={locked && checked}
                      onChange={() => toggleSkill(skill.id)}
                    />
                    <span>{skill.name}</span>
                  </label>
                )
              })}
            </div>
          </div>
        ))
      )}
      {error ? (
        <span className="form-field__error" role="alert">
          {error}
        </span>
      ) : null}
    </fieldset>
  )
}
