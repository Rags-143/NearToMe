import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { DashboardSection } from '../components/DashboardSection'
import { DriverProfileFields } from '../components/DriverProfileFields'
import { ManagedListingCard } from '../components/ManagedListingCard'
import { VehicleEditorForm } from '../components/VehicleEditorForm'
import { useAuth } from '../context/useAuth'
import type { VehicleFormValues, VehicleRecord } from '../types/transport'
import { listingsForSection } from '../utils/dashboard'
import {
  driverProfileToForm,
  emptyVehicleForm,
  getVehicleTypeName,
  imageForVehicleType,
  vehicleToFormValues,
} from '../utils/transport'
import { publicAsset } from '../utils/publicAsset'
import { validateDriverForm } from '../utils/validation'
import { NotFoundPage } from './NotFoundPage'

export function ProviderDriverProfilePage() {
  const { user, updateDriverProfile } = useAuth()
  const [values, setValues] = useState(driverProfileToForm(user?.driverProfile))
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof values, string>>
  >({})
  const [saved, setSaved] = useState(false)

  function handleSave() {
    const nextErrors = validateDriverForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    updateDriverProfile(values)
    setSaved(true)
  }

  return (
    <div className="dashboard-panel">
      <h1>Driver Profile</h1>
      <p>
        Driver name, mobile number, and profile photo come from the account
        profile. Driving skills require a licence number and licence photo.
        Driver details stay separate from any vehicles this account may own.
      </p>
      <DriverProfileFields
        values={values}
        errors={errors}
        ownerId={user?.id ?? 'driver-profile'}
        onChange={(nextValues) => {
          setValues(nextValues)
          setSaved(false)
        }}
      />
      <button type="button" className="btn btn--primary btn--large" onClick={handleSave}>
        Save driver profile
      </button>
      {saved ? (
        <p className="form-success">Driver profile saved for this demonstration session.</p>
      ) : null}
      <p>
        <Link to="/provider/listings/new?kind=driver-only" className="btn btn--secondary">
          Add driver-only listing
        </Link>
      </p>
    </div>
  )
}

function toVehicleRecord(
  values: VehicleFormValues,
  ownerId: string,
  vehicleId: string,
): VehicleRecord | null {
  if (values.vehicleTypeId === '') {
    return null
  }
  return {
    id: vehicleId,
    ownerId,
    vehicleTypeId: values.vehicleTypeId,
    registrationNumber: values.registrationNumber.trim().toUpperCase(),
    photos: values.photos.map((photo) => ({
      ...photo,
      kind: 'vehicle',
      storageKey: `vehicle-photos/${vehicleId}/${photo.id}`,
    })),
    location: values.location.trim(),
    pinCode: values.pinCode.trim(),
    availability: values.availability.trim(),
    rentalPrice: values.rentalPrice.trim(),
    priceUnit: values.priceUnit,
    rentalConditions: values.rentalConditions.trim(),
    status: values.status,
  }
}

export function ProviderVehiclesPage() {
  const { vehicles, managedListings, setVehicleStatus, deleteVehicle } = useAuth()
  const vehicleListings = listingsForSection(managedListings, 'vehicles')
  const [pendingDeleteId, setPendingDeleteId] = useState('')
  const pendingVehicle = vehicles.find((item) => item.id === pendingDeleteId)

  return (
    <div className="dashboard-panel">
      <DashboardSection
        title="MY VEHICLES"
        countLabel={`${vehicleListings.length} listing${vehicleListings.length === 1 ? '' : 's'} · ${vehicles.length} vehicle${vehicles.length === 1 ? '' : 's'}`}
        addTo="/provider/vehicles/new"
        emptyTitle="No vehicles yet"
        emptyText="Register a vehicle, then list it without a driver or with a driver."
        isEmpty={vehicleListings.length === 0 && vehicles.length === 0}
      >
        <div className="managed-list">
          {vehicleListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
      {vehicles.length > 0 ? (
        <div className="managed-list">
          <h2>Registered vehicles</h2>
          {vehicles.map((vehicle) => (
            <article key={vehicle.id} className="managed-list__item">
              <img
                src={publicAsset(
                  vehicle.photos[0]?.previewUrl ||
                    imageForVehicleType(vehicle.vehicleTypeId),
                )}
                alt=""
              />
              <div>
                <h3>{getVehicleTypeName(vehicle.vehicleTypeId)}</h3>
                <p>{vehicle.registrationNumber}</p>
                <p>
                  {vehicle.location} · {vehicle.pinCode}
                </p>
                <p>
                  {vehicle.priceUnit === 'negotiable'
                    ? 'Negotiable'
                    : `₹${vehicle.rentalPrice} ${vehicle.priceUnit}`}
                </p>
                <p>{vehicle.availability}</p>
                <p className="managed-list__status">{vehicle.status}</p>
              </div>
              <div className="managed-list__actions">
                <Link
                  to={`/provider/listings/new?kind=vehicle-only&vehicle=${vehicle.id}`}
                  className="btn btn--secondary"
                >
                  List without driver
                </Link>
                <Link
                  to={`/provider/listings/new?kind=vehicle-with-driver&vehicle=${vehicle.id}`}
                  className="btn btn--secondary"
                >
                  List with driver
                </Link>
                <Link
                  to={`/provider/vehicles/${vehicle.id}/edit`}
                  className="btn btn--secondary"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() =>
                    setVehicleStatus(
                      vehicle.id,
                      vehicle.status === 'active' ? 'inactive' : 'active',
                    )
                  }
                >
                  {vehicle.status === 'active' ? 'Mark inactive' : 'Mark active'}
                </button>
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={() => setPendingDeleteId(vehicle.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : null}
      <ConfirmDialog
        open={Boolean(pendingVehicle)}
        title="Delete this vehicle?"
        message={
          pendingVehicle
            ? `${getVehicleTypeName(pendingVehicle.vehicleTypeId)} ${pendingVehicle.registrationNumber} and its linked listings will be removed.`
            : ''
        }
        onCancel={() => setPendingDeleteId('')}
        onConfirm={() => {
          if (pendingVehicle) {
            deleteVehicle(pendingVehicle.id)
          }
          setPendingDeleteId('')
        }}
      />
    </div>
  )
}

export function ProviderNewVehiclePage() {
  const { user, saveVehicle } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return <NotFoundPage />
  }

  function handleSubmit(values: VehicleFormValues) {
    if (!user) {
      return
    }
    const vehicleId = `vehicle-${Date.now()}`
    const vehicle = toVehicleRecord(values, user.id, vehicleId)
    if (!vehicle) {
      return
    }
    saveVehicle(vehicle)
    navigate(`/provider/listings/new?kind=vehicle-only&vehicle=${vehicleId}`)
  }

  return (
    <div className="dashboard-panel">
      <VehicleEditorForm
        heading="Add Vehicle"
        ownerId={user.id}
        initialValues={emptyVehicleForm(
          `${user.villageTown}, ${user.district}`,
          user.pinCode,
        )}
        submitLabel="Save vehicle"
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export function ProviderEditVehiclePage() {
  const { vehicleId = '' } = useParams()
  const { user, vehicles, saveVehicle } = useAuth()
  const navigate = useNavigate()
  const vehicle = vehicles.find((item) => item.id === vehicleId)

  if (!user || !vehicle) {
    return <NotFoundPage />
  }

  function handleSubmit(values: VehicleFormValues) {
    if (!user || !vehicle) {
      return
    }
    const nextVehicle = toVehicleRecord(values, user.id, vehicle.id)
    if (!nextVehicle) {
      return
    }
    saveVehicle(nextVehicle)
    navigate('/provider/vehicles')
  }

  return (
    <div className="dashboard-panel">
      <VehicleEditorForm
        heading="Edit Vehicle"
        ownerId={user.id}
        initialValues={vehicleToFormValues(vehicle)}
        submitLabel="Update vehicle"
        onSubmit={handleSubmit}
      />
    </div>
  )
}
