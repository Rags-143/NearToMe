export interface Skill {
  id: string
  name: string
  aliases: string[]
  groupId: string
  iconSrc: string
}

export interface SkillGroup {
  id: string
  name: string
  description: string
  skills: Skill[]
}

export const listingPriceUnits = [
  'per hour',
  'per day',
  'per visit',
  'per job',
  'negotiable',
  'per km',
  'per trip',
] as const

export type ListingPriceUnit = (typeof listingPriceUnits)[number]
