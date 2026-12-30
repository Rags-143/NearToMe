import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { DashboardSection } from '../components/DashboardSection'
import { ListingEditorForm } from '../components/ListingEditorForm'
import { ManagedListingCard } from '../components/ManagedListingCard'
import { ProfileForm } from '../components/ProfileForm'
import { ProviderAvatar } from '../components/ProviderAvatar'
import { useAuth } from '../context/useAuth'
import { listingsForSection } from '../utils/dashboard'
import { emptyListingForm, listingToFormValues } from '../utils/listingForm'
import { getSkillById, imageForSkill } from '../utils/skills'
import {
  canOfferDriverServices,
  imageForVehicleType,
} from '../utils/transport'
import { imageForEquipmentType } from '../utils/equipment'
import type { ListingFormValues, ManagedListing } from '../types/account'
import type { EquipmentRecord } from '../types/equipment'
import type { VehicleRecord } from '../types/transport'
import { NotFoundPage } from './NotFoundPage'

function imageForListing(
  values: ListingFormValues,
  vehicle?: VehicleRecord,
  equipment?: EquipmentRecord,
): string {
  if (vehicle?.photos[0]?.previewUrl) {
    return vehicle.photos[0].previewUrl
  }
  if (equipment?.photos[0]?.previewUrl) {
    return equipment.photos[0].previewUrl
  }
  if (values.listingKind !== 'service') {
    return imageForVehicleType(vehicle?.vehicleTypeId ?? '')
  }
  if (values.categoryId === 'equipment-machinery') {
    return imageForEquipmentType(values.equipmentTypeId)
  }
  if (values.categoryId === 'vehicles-transportation') {
    return '/images/car-rental.svg'
  }
  return imageForSkill(values.skillId)
}

function toManagedListing(
  values: ListingFormValues,
  ownerId: string,
  listingId: string,
  fallbackImageSrc: string,
  vehicle?: VehicleRecord,
  equipment?: EquipmentRecord,
): ManagedListing | null {
  const categoryId =
    values.listingKind === 'service'
      ? values.categoryId
      : values.listingKind === 'driver-only'
        ? 'people-skills'
        : 'vehicles-transportation'
  if (categoryId === '') {
    return null
  }

  const listingPhotos = (
    values.listingPhotos.length > 0
      ? values.listingPhotos
      : (vehicle?.photos ?? equipment?.photos ?? [])
  ).map((photo) => ({
    ...photo,
    storageKey: `listing-photos/${listingId}/${photo.id}`,
  }))
  const imageSrc = listingPhotos[0]?.previewUrl || fallbackImageSrc

  return {
    id: listingId,
    ownerId,
    title: values.title.trim(),
    categoryId,
    skillId:
      values.listingKind === 'driver-only'
        ? 'driving'
        : values.listingKind === 'service' && categoryId === 'people-skills'
          ? values.skillId
          : '',
    location: values.location.trim(),
    pinCode: values.pinCode.trim(),
    serviceRadiusKm: Number(values.serviceRadiusKm),
    price: values.price.trim(),
    priceUnit: values.priceUnit.trim(),
    description: values.description.trim(),
    availability: values.availability.trim(),
    status: values.status,
    imageSrc,
    listingPhotos,
    listingKind: values.listingKind,
    vehicleId:
      values.listingKind === 'vehicle-only' ||
      values.listingKind === 'vehicle-with-driver'
        ? values.vehicleId
        : '',
    vehicleTypeId: vehicle?.vehicleTypeId ?? '',
    equipmentId:
      values.listingKind === 'service' && categoryId === 'equipment-machinery'
        ? values.equipmentId
        : '',
    equipmentTypeId:
      values.listingKind === 'service' && categoryId === 'equipment-machinery'
        ? values.equipmentTypeId || equipment?.equipmentTypeId || ''
        : '',
  }
}

function ListingTable({
  listings,
  emptyText,
}: {
  listings: ManagedListing[]
  emptyText: string
}) {
  if (listings.length === 0) {
    return <p className="empty-state">{emptyText}</p>
  }

  return (
    <div className="managed-list">
      {listings.map((listing) => (
        <ManagedListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
}

export function ProviderHomePage() {
  const { user, managedListings, vehicles, equipment } = useAuth()
  const skillListings = listingsForSection(managedListings, 'skills')
  const vehicleListings = listingsForSection(managedListings, 'vehicles')
  const equipmentListings = listingsForSection(managedListings, 'equipment')

  return (
    <div className="dashboard-panel">
      <div className="dashboard-identity">
        <ProviderAvatar
          name={user?.fullName ?? 'Provider'}
          photo={user?.profilePhoto}
          size="lg"
        />
        <div>
          <h1>Welcome, {user?.fullName}</h1>
          <p>
            One provider account can add skills, vehicles, and equipment. You
            can add more listings at any time. Driver details stay separate from
            vehicle records.
          </p>
        </div>
      </div>
      <div className="provider-totals">
        <p>{`${skillListings.length} skill listing${skillListings.length === 1 ? '' : 's'}`}</p>
        <p>{`${vehicleListings.length} vehicle listing${vehicleListings.length === 1 ? '' : 's'} · ${vehicles.length} vehicle${vehicles.length === 1 ? '' : 's'}`}</p>
        <p>{`${equipmentListings.length} equipment listing${equipmentListings.length === 1 ? '' : 's'} · ${equipment.length} equipment item${equipment.length === 1 ? '' : 's'}`}</p>
      </div>
      <DashboardSection
        title="MY SKILLS"
        countLabel={`${skillListings.length} listing${skillListings.length === 1 ? '' : 's'}`}
        addTo="/provider/skills/new"
        emptyTitle="No skill listings yet"
        emptyText="Add electrician, plumber, catering, chef, decorator, Poojarigalu, architect, folk composer, Veeragase, driver, or any other skill. Driving skills need a licence upload."
        isEmpty={skillListings.length === 0}
      >
        <div className="managed-list">
          {skillListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
      <DashboardSection
        title="MY VEHICLES"
        countLabel={`${vehicleListings.length} listing${vehicleListings.length === 1 ? '' : 's'}`}
        addTo="/provider/vehicles/new"
        emptyTitle="No vehicle listings yet"
        emptyText="Register a tractor, car, JCB, truck, or another vehicle, then list it with or without a driver."
        isEmpty={vehicleListings.length === 0}
      >
        <div className="managed-list">
          {vehicleListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
      <DashboardSection
        title="MY EQUIPMENT"
        countLabel={`${equipmentListings.length} listing${equipmentListings.length === 1 ? '' : 's'}`}
        addTo="/provider/equipment/new"
        emptyTitle="No equipment listings yet"
        emptyText="Register a water pump, generator, farm machine, or construction equipment and publish a listing."
        isEmpty={equipmentListings.length === 0}
      >
        <div className="managed-list">
          {equipmentListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
    </div>
  )
}

export function ProviderListingsPage() {
  const { managedListings } = useAuth()
  return (
    <div className="dashboard-panel">
      <h1>My Listings</h1>
      <ListingTable
        listings={managedListings}
        emptyText="No sample listings yet. Add a skill, vehicle, or equipment listing."
      />
    </div>
  )
}

export function ProviderActiveListingsPage() {
  const { managedListings } = useAuth()
  return (
    <div className="dashboard-panel">
      <h1>Active Listings</h1>
      <ListingTable
        listings={managedListings.filter((item) => item.status === 'active')}
        emptyText="No active sample listings."
      />
    </div>
  )
}

export function ProviderInactiveListingsPage() {
  const { managedListings } = useAuth()
  return (
    <div className="dashboard-panel">
      <h1>Inactive Listings</h1>
      <ListingTable
        listings={managedListings.filter((item) => item.status === 'inactive')}
        emptyText="No inactive sample listings."
      />
    </div>
  )
}

function listingFormFromSearch(
  searchParams: URLSearchParams,
  skillIds: string[],
  location: string,
  pinCode: string,
): ListingFormValues {
  const requestedSkill = searchParams.get('skill') ?? ''
  const skillId =
    requestedSkill && (skillIds.includes(requestedSkill) || getSkillById(requestedSkill))
      ? requestedSkill
      : ''
  const category = searchParams.get('category') ?? ''
  const listingKind = searchParams.get('kind') ?? ''
  const vehicleId = searchParams.get('vehicle') ?? ''
  const equipmentId = searchParams.get('equipment') ?? ''

  return emptyListingForm(skillId, location, pinCode, {
    categoryId:
      category === 'people-skills' ||
      category === 'equipment-machinery' ||
      category === 'vehicles-transportation'
        ? category
        : skillId
          ? 'people-skills'
          : '',
    listingKind:
      listingKind === 'driver-only' ||
      listingKind === 'vehicle-only' ||
      listingKind === 'vehicle-with-driver'
        ? listingKind
        : 'service',
    vehicleId,
    equipmentId,
    skillId: listingKind === 'driver-only' ? 'driving' : skillId,
  })
}

export function ProviderNewListingPage() {
  const { user, vehicles, equipment, saveManagedListing, updateProviderSkills } =
    useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [formError, setFormError] = useState('')
  const canDrive = canOfferDriverServices(
    user?.providerCapabilities,
    user?.skillIds,
    user?.driverProfile,
  )

  function handleSubmit(values: ListingFormValues) {
    if (!user) {
      return
    }
    if (
      (values.listingKind === 'driver-only' ||
        values.listingKind === 'vehicle-with-driver') &&
      !canDrive
    ) {
      setFormError(
        'Upload a driving licence before publishing a driver or with-driver listing.',
      )
      return
    }
    if (values.skillId && !user.skillIds.includes(values.skillId)) {
      updateProviderSkills([...user.skillIds, values.skillId])
    }
    const vehicle = vehicles.find((item) => item.id === values.vehicleId)
    const selectedEquipment = equipment.find(
      (item) => item.id === values.equipmentId,
    )
    const listing = toManagedListing(
      values,
      user.id,
      `managed-${Date.now()}`,
      imageForListing(values, vehicle, selectedEquipment),
      vehicle,
      selectedEquipment,
    )
    if (!listing) {
      return
    }
    saveManagedListing(listing)
    navigate('/provider')
  }

  return (
    <div className="dashboard-panel">
      {formError ? (
        <p className="form-field__error" role="alert">
          {formError}
        </p>
      ) : null}
      <ListingEditorForm
        heading="Add New Listing"
        initialValues={{
          ...listingFormFromSearch(
            searchParams,
            user?.skillIds ?? [],
            user ? `${user.villageTown}, ${user.district}` : '',
            user?.pinCode ?? '',
          ),
          equipmentTypeId:
            equipment.find(
              (item) => item.id === (searchParams.get('equipment') ?? ''),
            )?.equipmentTypeId ?? '',
        }}
        availableSkillIds={user?.skillIds ?? []}
        providerCapabilities={user?.providerCapabilities ?? []}
        vehicles={vehicles}
        equipment={equipment}
        driverLicenceReady={Boolean(
          user?.driverProfile?.licenceNumber &&
            user.driverProfile.licencePhoto?.previewUrl,
        )}
        skillIds={user?.skillIds ?? []}
        submitLabel="Save listing"
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export function ProviderEditListingPage() {
  const { listingId = '' } = useParams()
  const {
    user,
    vehicles,
    equipment,
    managedListings,
    saveManagedListing,
    updateProviderSkills,
  } = useAuth()
  const navigate = useNavigate()
  const listing = managedListings.find((item) => item.id === listingId)
  const [formError, setFormError] = useState('')
  const canDrive = canOfferDriverServices(
    user?.providerCapabilities,
    user?.skillIds,
    user?.driverProfile,
  )

  if (!listing || !user) {
    return <NotFoundPage />
  }

  const currentListing = listing
  const currentUser = user

  function handleSubmit(values: ListingFormValues) {
    if (
      (values.listingKind === 'driver-only' ||
        values.listingKind === 'vehicle-with-driver') &&
      !canDrive
    ) {
      setFormError(
        'Upload a driving licence before publishing a driver or with-driver listing.',
      )
      return
    }
    if (values.skillId && !currentUser.skillIds.includes(values.skillId)) {
      updateProviderSkills([...currentUser.skillIds, values.skillId])
    }
    const vehicle = vehicles.find((item) => item.id === values.vehicleId)
    const selectedEquipment = equipment.find(
      (item) => item.id === values.equipmentId,
    )
    const nextListing = toManagedListing(
      values,
      currentUser.id,
      currentListing.id,
      currentListing.imageSrc,
      vehicle,
      selectedEquipment,
    )
    if (!nextListing) {
      return
    }
    saveManagedListing(nextListing)
    navigate('/provider')
  }

  return (
    <div className="dashboard-panel">
      {formError ? (
        <p className="form-field__error" role="alert">
          {formError}
        </p>
      ) : null}
      <ListingEditorForm
        heading="Edit Listing"
        initialValues={listingToFormValues(listing)}
        availableSkillIds={user.skillIds}
        providerCapabilities={user.providerCapabilities}
        vehicles={vehicles}
        equipment={equipment}
        driverLicenceReady={Boolean(
          user.driverProfile?.licenceNumber &&
            user.driverProfile.licencePhoto?.previewUrl,
        )}
        skillIds={user.skillIds}
        submitLabel="Update listing"
        onSubmit={handleSubmit}
      />
      <p>
        <Link to="/provider" className="btn btn--secondary">
          Back to dashboard
        </Link>
      </p>
    </div>
  )
}

export function ProviderProfilePage() {
  return (
    <div className="dashboard-panel">
      <ProfileForm />
    </div>
  )
}
