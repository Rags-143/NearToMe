import { equipmentTypes } from '../types/equipment'
import type {
  EquipmentFormValues,
  EquipmentRecord,
  EquipmentTypeId,
} from '../types/equipment'

export function isEquipmentTypeId(value: string): value is EquipmentTypeId {
  return equipmentTypes.some((item) => item.id === value)
}

export function getEquipmentTypeName(equipmentTypeId: string): string {
  return (
    equipmentTypes.find((item) => item.id === equipmentTypeId)?.name ??
    equipmentTypeId
  )
}

export function imageForEquipmentType(equipmentTypeId: string): string {
  return (
    equipmentTypes.find((item) => item.id === equipmentTypeId)?.iconSrc ??
    '/images/water-pump.svg'
  )
}

export function emptyEquipmentForm(
  location = '',
  pinCode = '',
): EquipmentFormValues {
  return {
    equipmentTypeId: '',
    name: '',
    photos: [],
    location,
    pinCode,
    availability: '',
    rentalPrice: '',
    priceUnit: 'per day',
    rentalConditions: '',
    status: 'active',
  }
}

export function equipmentToFormValues(
  equipment: EquipmentRecord,
): EquipmentFormValues {
  return {
    equipmentTypeId: equipment.equipmentTypeId,
    name: equipment.name,
    photos: equipment.photos,
    location: equipment.location,
    pinCode: equipment.pinCode,
    availability: equipment.availability,
    rentalPrice: equipment.rentalPrice,
    priceUnit: equipment.priceUnit,
    rentalConditions: equipment.rentalConditions,
    status: equipment.status,
  }
}
