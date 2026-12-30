import type { Skill, SkillGroup } from '../types/skills'

function skill(
  id: string,
  name: string,
  groupId: string,
  aliases: string[],
  iconSrc: string,
): Skill {
  return { id, name, groupId, aliases, iconSrc }
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'home-construction',
    name: 'Home and construction',
    description: 'Household repair, building, and finishing skills.',
    skills: [
      skill('electrical-work', 'Electrician', 'home-construction', [
        'electrician',
        'electrical',
        'wiring',
      ], '/images/electrician.svg'),
      skill('plumbing', 'Plumber', 'home-construction', [
        'plumber',
        'pipe',
        'tap',
      ], '/images/plumber.svg'),
      skill('civil-work', 'Civil Worker', 'home-construction', [
        'mason',
        'construction',
        'civil',
        'civil worker',
      ], '/images/electrician.svg'),
      skill('carpentry', 'Carpenter', 'home-construction', [
        'carpenter',
        'woodwork',
      ], '/images/carpenter.svg'),
      skill('painting', 'Painter', 'home-construction', [
        'painter',
        'paint',
      ], '/images/electrician.svg'),
      skill('welding', 'Welding', 'home-construction', ['welder', 'fabrication'], '/images/mechanic.svg'),
    ],
  },
  {
    id: 'driving-machines',
    name: 'Driving and machine operation',
    description: 'Driver and operator skills for local work.',
    skills: [
      skill('driving', 'Driver', 'driving-machines', [
        'driver',
        'driving',
        'chauffeur',
      ], '/images/car-rental.svg'),
      skill('tractor-driving', 'Tractor driving', 'driving-machines', [
        'tractor driver',
        'tractor operator',
      ], '/images/tractor.svg'),
      skill('jcb-operation', 'JCB operation', 'driving-machines', [
        'jcb operator',
        'jcb driver',
        'excavator operator',
      ], '/images/jcb.svg'),
    ],
  },
  {
    id: 'events-food',
    name: 'Events, food, and decoration',
    description: 'Catering teams, chefs, and event decorators.',
    skills: [
      skill('catering-team', 'Catering team', 'events-food', [
        'catering',
        'catring',
        'catring team',
        'caterers',
        'food catering',
      ], '/images/catering.svg'),
      skill('chef', 'Chef', 'events-food', [
        'chef',
        'cheff',
        'cook',
        'cooks',
      ], '/images/chef.svg'),
      skill('decorator', 'Decorators', 'events-food', [
        'decorator',
        'decorators',
        'decoration',
        'event decoration',
      ], '/images/decorator.svg'),
    ],
  },
  {
    id: 'culture-professional',
    name: 'Ceremony, culture, and professional work',
    description: 'Priests, architects, folk composers, and Veeragase performers.',
    skills: [
      skill('poojari', 'Poojarigalu', 'culture-professional', [
        'poojari',
        'poojarigalu',
        'poojaari',
        'priest',
        'priests',
        'purohit',
      ], '/images/poojari.svg'),
      skill('architect', 'Architect', 'culture-professional', [
        'architect',
        'architecture',
        'house plan',
      ], '/images/architect.svg'),
      skill('folk-composer', 'Folk composers', 'culture-professional', [
        'folk composer',
        'folkcomposers',
        'folk composers',
        'janapada geete',
        'lyricist',
      ], '/images/folk-composer.svg'),
      skill('veeragase', 'Veeragase', 'culture-professional', [
        'veeragase',
        'veeragashe',
        'veera gase',
        'veeragase artist',
        'folk dance',
      ], '/images/veeragase.svg'),
    ],
  },
  {
    id: 'mechanical-farm',
    name: 'Mechanical and farm work',
    description: 'Repair, servicing, and farm labour skills.',
    skills: [
      skill('mechanical-work', 'Mechanic', 'mechanical-farm', [
        'mechanic',
        'mechanical work',
        'repair',
      ], '/images/mechanic.svg'),
      skill('agricultural-labour', 'Agricultural Labour', 'mechanical-farm', [
        'farm labour',
        'farm worker',
        'agricultural worker',
      ], '/images/tractor.svg'),
      skill('other-skill', 'Other skills', 'mechanical-farm', [
        'other',
        'custom skill',
      ], '/images/electrician.svg'),
    ],
  },
]

export const skills: Skill[] = skillGroups.flatMap((group) => group.skills)

export const dashboardSkillIds = [
  'electrical-work',
  'plumbing',
  'civil-work',
  'carpentry',
  'painting',
  'mechanical-work',
  'driving',
  'agricultural-labour',
  'catering-team',
  'chef',
  'decorator',
  'poojari',
  'architect',
  'folk-composer',
  'veeragase',
  'other-skill',
] as const

export const dashboardSkills = dashboardSkillIds
  .map((skillId) => skills.find((skill) => skill.id === skillId))
  .filter((skill): skill is Skill => Boolean(skill))
