import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CategoryChoiceCards } from '../components/CategoryChoiceCards'
import { DashboardSection } from '../components/DashboardSection'
import { DriverProfileFields } from '../components/DriverProfileFields'
import { ManagedListingCard } from '../components/ManagedListingCard'
import { useAuth } from '../context/useAuth'
import { dashboardSkills, skills } from '../data/skills'
import type { DriverFormValues } from '../types/transport'
import { listingsForSection } from '../utils/dashboard'
import { publicAsset } from '../utils/publicAsset'
import {
  driverProfileToForm,
  emptyDriverForm,
  isDrivingSkill,
} from '../utils/transport'
import { validateDriverForm } from '../utils/validation'

export function ProviderSkillsPage() {
  const { user, managedListings } = useAuth()
  const skillListings = listingsForSection(managedListings, 'skills')
  const selectedSkills = (user?.skillIds ?? [])
    .map((skillId) => skills.find((skill) => skill.id === skillId) ?? null)
    .filter((skill) => skill !== null)

  return (
    <div className="dashboard-panel">
      <DashboardSection
        title="MY SKILLS"
        countLabel={`${skillListings.length} listing${skillListings.length === 1 ? '' : 's'}`}
        addTo="/provider/skills/new"
        emptyTitle="No skill listings yet"
        emptyText="Add electrician, catering, chef, decorator, Poojarigalu, architect, folk composer, Veeragase, or any other skill, then publish a listing for each skill."
        isEmpty={skillListings.length === 0}
      >
        <div className="managed-list">
          {skillListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
      {selectedSkills.length > 0 ? (
        <div className="skill-listing-links">
          {selectedSkills.map((skill) => (
            <article key={skill.id} className="dashboard-card">
              <img src={publicAsset(skill.iconSrc)} alt="" className="choice-card__icon" />
              <h2>{skill.name}</h2>
              <Link
                to={
                  isDrivingSkill(skill.id) && skill.id === 'driving'
                    ? '/provider/listings/new?kind=driver-only'
                    : `/provider/listings/new?skill=${skill.id}&category=people-skills`
                }
                className="btn btn--secondary"
              >
                Add listing
              </Link>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function ProviderNewSkillsPage() {
  const { user, updateProviderSkills, updateDriverProfile } = useAuth()
  const navigate = useNavigate()
  const [skillIds, setSkillIds] = useState<string[]>(user?.skillIds ?? [])
  const [driverValues, setDriverValues] = useState<DriverFormValues>(
    user?.driverProfile
      ? driverProfileToForm(user.driverProfile)
      : emptyDriverForm(),
  )
  const [driverErrors, setDriverErrors] = useState<
    Partial<Record<keyof DriverFormValues, string>>
  >({})
  const [error, setError] = useState('')
  const needsLicence = skillIds.some((skillId) => isDrivingSkill(skillId))

  function handleSave() {
    if (skillIds.length === 0) {
      setError('Select at least one skill.')
      return
    }
    if (needsLicence) {
      const nextDriverErrors = validateDriverForm(driverValues)
      setDriverErrors(nextDriverErrors)
      if (Object.keys(nextDriverErrors).length > 0) {
        setError('Driving skills require a driving licence upload and driver details.')
        return
      }
      updateDriverProfile(driverValues)
    }
    updateProviderSkills(skillIds)
    const firstSkill = skillIds[0]
    navigate(
      firstSkill === 'driving'
        ? '/provider/listings/new?kind=driver-only'
        : `/provider/listings/new?skill=${firstSkill}&category=people-skills`,
    )
  }

  return (
    <div className="dashboard-panel">
      <h1>Add skills</h1>
      <p>
        Select every skill this account can offer. You can add more skills later.
        Driver, tractor driving, and JCB operation require a driving licence.
      </p>
      <CategoryChoiceCards
        legend="Skills"
        hint="Select one or more skills."
        multiple
        items={[
          ...dashboardSkills,
          ...skills.filter(
            (skill) =>
              !dashboardSkills.some((item) => item.id === skill.id) &&
              skillIds.includes(skill.id),
          ),
        ].map((skill) => ({
          id: skill.id,
          name: skill.name,
          iconSrc: skill.iconSrc,
        }))}
        selectedIds={skillIds}
        onChange={(nextIds) => {
          const pickerIds = new Set([
            ...dashboardSkills.map((skill) => skill.id),
            ...skillIds,
          ])
          const preserved = skillIds.filter((skillId) => !pickerIds.has(skillId))
          setSkillIds([...preserved, ...nextIds])
          setError('')
        }}
      />
      {needsLicence ? (
        <DriverProfileFields
          values={driverValues}
          errors={driverErrors}
          ownerId={user?.id ?? 'driver-profile'}
          onChange={setDriverValues}
        />
      ) : null}
      {error ? (
        <p className="form-field__error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="button" className="btn btn--primary btn--large" onClick={handleSave}>
        Save skills and add listing
      </button>
    </div>
  )
}
