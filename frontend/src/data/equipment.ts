import type { EquipmentRecord } from '../types/equipment'
import { demoEquipmentPhoto } from '../utils/images'

export const demoEquipment: EquipmentRecord[] = [
  {
    id: 'equipment-ramesh-pump',
    ownerId: 'user-provider',
    equipmentTypeId: 'water-pump',
    name: 'Farm water pump',
    photos: [
      demoEquipmentPhoto(
        'equipment-ramesh-pump',
        '/images/water-pump.svg',
        'Farm water pump',
      ),
    ],
    location: 'Anand, Gujarat',
    pinCode: '388001',
    availability: 'Available today, 8:00 AM – 6:00 PM',
    rentalPrice: '350',
    priceUnit: 'per day',
    rentalConditions: 'Customer arranges transport. Fuel extra.',
    status: 'inactive',
  },
]
