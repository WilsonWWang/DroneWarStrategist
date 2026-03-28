import type { LessonLearned } from '../types/index.ts'

export const lessons: LessonLearned[] = [
  {
    id: 'cost-asymmetry', title: 'Cost Asymmetry as Strategic Weapon', category: 'economic', importance: 'critical',
    description: 'A $500 FPV drone destroying a $3M tank or a $20K Shahed forcing the use of a $3M Patriot interceptor represents a strategic-level cost imposition that is unsustainable for defenders. This inverts the traditional advantage of wealthy militaries.',
    conflictIds: ['russia-ukraine', 'red-sea-2024'], droneIds: ['fpv-drone', 'shahed-136', 'samad-3'],
  },
  {
    id: 'fpv-democratization', title: 'FPV Drones Democratize Precision Strike', category: 'tactical', importance: 'critical',
    description: '$500 commercial FPV drones modified with grenades give individual soldiers precision strike capability that previously required dedicated close air support or guided missiles costing 100-1000x more.',
    conflictIds: ['russia-ukraine'], droneIds: ['fpv-drone'],
  },
  {
    id: 'naval-drone-revolution', title: 'Naval Drones Can Neutralize a Conventional Navy', category: 'strategic', importance: 'critical',
    description: 'Ukraine, with no navy, forced the Russian Black Sea Fleet to withdraw from Crimea using $250K sea drones against billion-dollar warships. This challenges centuries of naval doctrine built around capital ship dominance.',
    conflictIds: ['russia-ukraine'], droneIds: ['magura-v5'],
  },
  {
    id: 'loitering-sead', title: 'Loitering Munitions Transform SEAD', category: 'tactical', importance: 'high',
    description: "The IAI Harop's use in Nagorno-Karabakh demonstrated that loitering anti-radiation drones can systematically dismantle sophisticated air defense networks like the S-300, without risking manned aircraft.",
    conflictIds: ['nagorno-karabakh-2020'], droneIds: ['iai-harop'],
  },
  {
    id: 'mass-saturation', title: 'Mass Drone Saturation Overwhelms Point Defense', category: 'strategic', importance: 'critical',
    description: 'Waves of 100+ Shahed drones overwhelm air defense systems designed to engage small numbers of expensive missiles. Quantity has a quality of its own when the cost-per-unit approaches negligible.',
    conflictIds: ['russia-ukraine', 'red-sea-2024'], droneIds: ['shahed-136', 'samad-3'],
  },
  {
    id: 'commercial-military', title: 'Commercial Technology Enables Military Capability', category: 'technological', importance: 'high',
    description: 'Off-the-shelf DJI components, racing drone parts, and commercial GPS/video systems create military capability for a fraction of traditional defense procurement costs, shortcutting decades of R&D.',
    conflictIds: ['russia-ukraine'], droneIds: ['fpv-drone'],
  },
  {
    id: 'ew-primary-counter', title: 'Electronic Warfare is the Primary Counter-Drone Tool', category: 'technological', importance: 'high',
    description: 'GPS jamming, signal spoofing, and communication link disruption are more cost-effective than kinetic intercept for countering cheap drones. EW is the only scalable counter-drone solution.',
    conflictIds: ['russia-ukraine'], droneIds: ['shahed-136', 'fpv-drone', 'lancet-3'],
  },
  {
    id: 'isr-fusion', title: 'ISR-Strike Fusion Shortens Kill Chains', category: 'tactical', importance: 'high',
    description: 'Drones that simultaneously provide ISR and strike capability compress the find-fix-track-target-engage-assess (F2T2EA) cycle from hours to minutes, outpacing traditional command structures.',
    conflictIds: ['russia-ukraine', 'us-war-on-terror'], droneIds: ['mq-9-reaper', 'bayraktar-tb2'],
  },
  {
    id: 'terrain-masking', title: 'Terrain Masking Extends Drone Survivability', category: 'tactical', importance: 'medium',
    description: 'Low-flying drones exploiting terrain features — valleys, tree lines, urban canyons — can defeat radar-based detection systems. Terrain becomes a tool for drone operators, not just ground forces.',
    conflictIds: ['russia-ukraine', 'nagorno-karabakh-2020'], droneIds: ['fpv-drone', 'lancet-3'],
  },
  {
    id: 'drone-attrition', title: 'Drone Warfare Favors Attacker in Cost Attrition', category: 'economic', importance: 'critical',
    description: 'The attacker sets the exchange rate: cheap drones force defenders to expend expensive interceptors at unsustainable ratios. The defender cannot win the cost war without a paradigm shift in counter-drone technology.',
    conflictIds: ['russia-ukraine', 'red-sea-2024'], droneIds: ['shahed-136', 'fpv-drone', 'samad-3'],
  },
  {
    id: 'swarm-coordination', title: 'Swarm Tactics Multiply Individual Drone Effectiveness', category: 'tactical', importance: 'high',
    description: 'Coordinated multi-drone attacks from different vectors overwhelm defenses designed for sequential engagement. Even simple coordination (simultaneous arrival) dramatically increases penetration probability.',
    conflictIds: ['russia-ukraine'], droneIds: ['shahed-136', 'magura-v5'],
  },
  {
    id: 'infrastructure-vulnerability', title: 'Critical Infrastructure Remains Vulnerable', category: 'strategic', importance: 'critical',
    description: 'The Aramco attack proved that even the most heavily defended facilities can be struck by low-cost drone swarms. Protecting sprawling infrastructure against distributed aerial threats remains an unsolved problem.',
    conflictIds: ['red-sea-2024'], droneIds: ['samad-3'],
  },
  {
    id: 'psychological-impact', title: 'Persistent Drone Presence Creates Psychological Effect', category: 'tactical', importance: 'medium',
    description: 'The constant threat of overhead FPV drones fundamentally changes soldier behavior, morale, and movement patterns. Troops under persistent drone observation move slower, disperse more, and suffer increased psychological stress.',
    conflictIds: ['russia-ukraine'], droneIds: ['fpv-drone', 'lancet-3'],
  },
  {
    id: 'adaptation-speed', title: 'Adaptation Cycle Speed Determines Advantage', category: 'strategic', importance: 'high',
    description: 'Both Ukraine and Russia demonstrated rapid iteration on drone tactics, designs, and countermeasures. The side that adapts faster gains temporary advantage in an ever-evolving drone arms race.',
    conflictIds: ['russia-ukraine'], droneIds: ['fpv-drone', 'lancet-3', 'shahed-136'],
  },
  {
    id: 'logistics-simplicity', title: 'Logistical Simplicity is a Strategic Advantage', category: 'logistical', importance: 'high',
    description: 'Small drones are easy to transport, store, and deploy compared to manned aircraft. A truck can carry hundreds of FPV drones; a single airfield supports dozens of TB2s. This collapses the logistical tail.',
    conflictIds: ['russia-ukraine', 'nagorno-karabakh-2020'], droneIds: ['fpv-drone', 'bayraktar-tb2'],
  },
]
