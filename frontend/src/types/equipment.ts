import type { StoredImage } from './images'

export type EquipmentTypeId =
  | 'water-pump'
  | 'agricultural-machinery'
  | 'construction-equipment'
  | 'generator'
  | 'other-equipment'

export interface EquipmentType {
  id: EquipmentTypeId
  name: string
  iconSrc: string
}

export const equipmentTypes: EquipmentType[] = [
  { id: 'water-pump', name: 'Water Pump', iconSrc: '/images/water-pump.svg' },
  {
    id: 'agricultural-machinery',
    name: 'Agricultural Machinery',
    iconSrc: '/images/tractor.svg',
  },
  {
    id: 'construction-equipment',
    name: 'Construction Equipment',
    iconSrc: '/images/jcb.svg',
  },
  { id: 'generator', name: 'Generator', iconSrc: '/images/mechanic.svg' },
  {
    id: 'other-equipment',
    name: 'Other equipment',
    iconSrc: '/images/water-pump.svg',
  },
]

export interface EquipmentRecord {
  id: string
  ownerId: string
  equipmentTypeId: EquipmentTypeId
  name: string
  photos: StoredImage[]
  location: string
  pinCode: string
  availability: string
  rentalPrice: string
  priceUnit: string
  rentalConditions: string
  status: 'active' | 'inactive'
}

export interface EquipmentFormValues {
  equipmentTypeId: EquipmentTypeId | ''
  name: string
  photos: StoredImage[]
  location: string
  pinCode: string
  availability: string
  rentalPrice: string
  priceUnit: string
  rentalConditions: string
  status: 'active' | 'inactive'
}
