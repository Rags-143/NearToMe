import { skillGroups, skills } from '../data/skills'
import type { Skill, SkillGroup } from '../types/skills'

export function getSkillById(skillId: string): Skill | undefined {
  return skills.find((skill) => skill.id === skillId)
}

export function getSkillGroupById(groupId: string): SkillGroup | undefined {
  return skillGroups.find((group) => group.id === groupId)
}

export function getSkillGroupBySkillId(skillId: string): SkillGroup | undefined {
  const skill = getSkillById(skillId)
  return skill ? getSkillGroupById(skill.groupId) : undefined
}

export function isSkillId(value: string): boolean {
  return skills.some((skill) => skill.id === value)
}

export function skillSearchText(skill: Skill): string {
  return [skill.name, skill.id, ...skill.aliases].join(' ').toLowerCase()
}

export function filterSkillGroups(query: string): SkillGroup[] {
  const needle = query.trim().toLowerCase()
  if (!needle) {
    return skillGroups
  }

  return skillGroups
    .map((group) => ({
      ...group,
      skills: group.skills.filter((skill) => {
        const groupMatch = group.name.toLowerCase().includes(needle)
        return groupMatch || skillSearchText(skill).includes(needle)
      }),
    }))
    .filter((group) => group.skills.length > 0)
}

export function imageForSkill(skillId: string): string {
  return getSkillById(skillId)?.iconSrc ?? '/images/electrician.svg'
}
