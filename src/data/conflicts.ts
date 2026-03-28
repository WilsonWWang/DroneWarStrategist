import type { Conflict } from './types/index.ts'

export const conflicts: Conflict[] = [
  {
    id: 'russia-ukraine',
    name: 'Russia-Ukraine War',
    dateRange: '2022-present',
    region: 'Eastern Europe',
    description: 'The largest conventional war in Europe since WWII, and the defining conflict for drone warfare evolution.',
    operationIds: ['snake-island', 'moskva-sinking', 'kerch-bridge', 'black-sea-naval', 'shahed-waves', 'bakhmut-fpv'],
    keyDrones: ['bayraktar-tb2', 'shahed-136', 'lancet-3', 'fpv-drone', 'magura-v5'],
    summary: 'The Russia-Ukraine war has become the laboratory for modern drone warfare. Every category of drone — from $500 FPV kamikazes to naval USVs — has been deployed at scale for the first time, generating lessons that will define military doctrine for decades.',
  },
  {
    id: 'nagorno-karabakh-2020',
    name: '2020 Nagorno-Karabakh War',
    dateRange: 'Sep-Nov 2020',
    region: 'South Caucasus',
    description: 'A 44-day war where Azerbaijani drone superiority proved decisive against Armenian conventional forces.',
    operationIds: ['nagorno-karabakh-2020'],
    keyDrones: ['bayraktar-tb2', 'iai-harop'],
    summary: "Azerbaijan's systematic use of TB2 and Harop drones to destroy Armenian air defense and armored forces demonstrated that drones could be war-winning weapons, not just supplements to conventional forces.",
  },
  {
    id: 'us-war-on-terror',
    name: 'US War on Terror',
    dateRange: '2001-2021',
    region: 'Middle East / Central Asia',
    description: 'Two decades of US drone operations that pioneered armed UAV doctrine and targeted killing.',
    operationIds: ['soleimani-strike'],
    keyDrones: ['mq-9-reaper', 'mq-1-predator'],
    summary: 'The US pioneered the armed drone era with Predator and Reaper operations across Afghanistan, Iraq, Yemen, and Somalia. These operations established the legal, ethical, and tactical frameworks for drone warfare.',
  },
  {
    id: 'red-sea-2024',
    name: 'Red Sea Crisis',
    dateRange: '2019-present',
    region: 'Middle East / Red Sea',
    description: 'Houthi and Iranian drone operations targeting Saudi Arabia and Red Sea shipping.',
    operationIds: ['aramco-2019', 'red-sea-campaign'],
    keyDrones: ['samad-3', 'mohajer-6', 'shahed-136'],
    summary: 'From the 2019 Aramco attack to the 2024 Red Sea shipping crisis, Iranian-designed drones in Houthi hands demonstrated that non-state actors can threaten global economic infrastructure and major naval powers with cheap drone technology.',
  },
]
