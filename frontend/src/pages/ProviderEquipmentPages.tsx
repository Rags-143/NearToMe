import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { DashboardSection } from '../components/DashboardSection'
import { EquipmentEditorForm } from '../components/EquipmentEditorForm'
import { ManagedListingCard } from '../components/ManagedListingCard'
import { useAuth } from '../context/useAuth'
import type { EquipmentFormValues, EquipmentRecord } from '../types/equipment'
import { listingsForSection } from '../utils/dashboard'
import {
  emptyEquipmentForm,
  equipmentToFormValues,
  getEquipmentTypeName,
  imageForEquipmentType,
} from '../utils/equipment'
import { publicAsset } from '../utils/publicAsset'
import { NotFoundPage } from './NotFoundPage'

function toEquipmentRecord(
  values: EquipmentFormValues,
  ownerId: string,
  equipmentId: string,
): EquipmentRecord | null {
  if (values.equipmentTypeId === '') {
    return null
  }
  return {
    id: equipmentId,
    ownerId,
    equipmentTypeId: values.equipmentTypeId,
    name: values.name.trim(),
    photos: values.photos.map((photo) => ({
      ...photo,
      kind: 'equipment',
      storageKey: `equipment-photos/${equipmentId}/${photo.id}`,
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

export function ProviderEquipmentPage() {
  const { equipment, managedListings, setEquipmentStatus, deleteEquipment } =
    useAuth()
  const equipmentListings = listingsForSection(managedListings, 'equipment')
  const [pendingDeleteId, setPendingDeleteId] = useState('')
  const pendingItem = equipment.find((item) => item.id === pendingDeleteId)

  return (
    <div className="dashboard-panel">
      <DashboardSection
        title="MY EQUIPMENT"
        countLabel={`${equipmentListings.length} listing${equipmentListings.length === 1 ? '' : 's'} · ${equipment.length} item${equipment.length === 1 ? '' : 's'}`}
        addTo="/provider/equipment/new"
        emptyTitle="No equipment listings yet"
        emptyText="Register equipment, then publish a listing with price, location, and photos."
        isEmpty={equipmentListings.length === 0 && equipment.length === 0}
      >
        <div className="managed-list">
          {equipmentListings.map((listing) => (
            <ManagedListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </DashboardSection>
      {equipment.length > 0 ? (
        <div className="managed-list">
          <h2>Registered equipment</h2>
          {equipment.map((item) => (
            <article key={item.id} className="managed-list__item">
              <img
                src={publicAsset(
                  item.photos[0]?.previewUrl ||
                    imageForEquipmentType(item.equipmentTypeId),
                )}
                alt=""
              />
              <div>
                <h3>{item.name}</h3>
                <p>{getEquipmentTypeName(item.equipmentTypeId)}</p>
                <p>
                  {item.location} · {item.pinCode}
                </p>
                <p>
                  {item.priceUnit === 'negotiable'
                    ? 'Negotiable'
                    : `₹${item.rentalPrice} ${item.priceUnit}`}
                </p>
                <p className="managed-list__status">{item.status}</p>
              </div>
              <div className="managed-list__actions">
                <Link
                  to={`/provider/listings/new?category=equipment-machinery&equipment=${item.id}`}
                  className="btn btn--secondary"
                >
                  Add listing
                </Link>
                <Link
                  to={`/provider/equipment/${item.id}/edit`}
                  className="btn btn--secondary"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() =>
                    setEquipmentStatus(
                      item.id,
                      item.status === 'active' ? 'inactive' : 'active',
                    )
                  }
                >
                  {item.status === 'active' ? 'Mark inactive' : 'Mark active'}
                </button>
                <button
                  type="button"
                  className="btn btn--danger"
                  onClick={() => setPendingDeleteId(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : null}
      <ConfirmDialog
        open={Boolean(pendingItem)}
        title="Delete this equipment?"
        message={
          pendingItem
            ? `"${pendingItem.name}" and its linked listings will be removed.`
            : ''
        }
        onCancel={() => setPendingDeleteId('')}
        onConfirm={() => {
          if (pendingItem) {
            deleteEquipment(pendingItem.id)
          }
          setPendingDeleteId('')
        }}
      />
    </div>
  )
}

export function ProviderNewEquipmentPage() {
  const { user, saveEquipment } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return <NotFoundPage />
  }

  function handleSubmit(values: EquipmentFormValues) {
    if (!user) {
      return
    }
    const equipmentId = `equipment-${Date.now()}`
    const item = toEquipmentRecord(values, user.id, equipmentId)
    if (!item) {
      return
    }
    saveEquipment(item)
    navigate(
      `/provider/listings/new?category=equipment-machinery&equipment=${equipmentId}`,
    )
  }

  return (
    <div className="dashboard-panel">
      <EquipmentEditorForm
        heading="Add Equipment"
        ownerId={user.id}
        initialValues={emptyEquipmentForm(
          `${user.villageTown}, ${user.district}`,
          user.pinCode,
        )}
        submitLabel="Save equipment"
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export function ProviderEditEquipmentPage() {
  const { equipmentId = '' } = useParams()
  const { user, equipment, saveEquipment } = useAuth()
  const navigate = useNavigate()
  const item = equipment.find((entry) => entry.id === equipmentId)

  if (!user || !item) {
    return <NotFoundPage />
  }

  function handleSubmit(values: EquipmentFormValues) {
    if (!user || !item) {
      return
    }
    const nextItem = toEquipmentRecord(values, user.id, item.id)
    if (!nextItem) {
      return
    }
    saveEquipment(nextItem)
    navigate('/provider/equipment')
  }

  return (
    <div className="dashboard-panel">
      <EquipmentEditorForm
        heading="Edit Equipment"
        ownerId={user.id}
        initialValues={equipmentToFormValues(item)}
        submitLabel="Update equipment"
        onSubmit={handleSubmit}
      />
    </div>
  )
}
