import type { CostComparisonItem } from '../types/index.ts'

export const costComparisons: CostComparisonItem[] = [
  // Drones
  { item: 'FPV Drone', type: 'drone', unitCostUsd: 500, category: 'FPV' },
  { item: 'Samad-3', type: 'drone', unitCostUsd: 10_000, category: 'Loitering' },
  { item: 'Shahed-136', type: 'drone', unitCostUsd: 20_000, category: 'Loitering' },
  { item: 'Lancet-3', type: 'drone', unitCostUsd: 35_000, category: 'Loitering' },
  { item: 'Switchblade 600', type: 'drone', unitCostUsd: 55_000, category: 'Loitering' },
  { item: 'Phoenix Ghost', type: 'drone', unitCostUsd: 100_000, category: 'Loitering' },
  { item: 'Magura V5 (USV)', type: 'drone', unitCostUsd: 250_000, category: 'Naval' },
  { item: 'Mohajer-6', type: 'drone', unitCostUsd: 500_000, category: 'UCAV' },
  { item: 'Wing Loong II', type: 'drone', unitCostUsd: 2_000_000, category: 'UCAV' },
  { item: 'Bayraktar TB2', type: 'drone', unitCostUsd: 5_000_000, category: 'UCAV' },
  { item: 'IAI Harop', type: 'drone', unitCostUsd: 10_000_000, category: 'Loitering' },
  { item: 'Bayraktar Akinci', type: 'drone', unitCostUsd: 25_000_000, category: 'UCAV' },
  { item: 'MQ-9 Reaper', type: 'drone', unitCostUsd: 32_000_000, category: 'UCAV' },

  // Defense / Interceptors
  { item: 'Gepard 35mm Round', type: 'defense', unitCostUsd: 1_000, category: 'Gun-based' },
  { item: 'MANPADS Missile', type: 'defense', unitCostUsd: 50_000, category: 'Short-range SAM' },
  { item: 'IRIS-T SLM', type: 'defense', unitCostUsd: 430_000, category: 'Medium-range SAM' },
  { item: 'NASAMS Missile', type: 'defense', unitCostUsd: 500_000, category: 'Medium-range SAM' },
  { item: 'AIM-120 AMRAAM', type: 'defense', unitCostUsd: 1_100_000, category: 'Air-to-Air' },
  { item: 'SM-2 Standard', type: 'defense', unitCostUsd: 2_100_000, category: 'Naval SAM' },
  { item: 'Buk-M1 Missile', type: 'defense', unitCostUsd: 1_500_000, category: 'Medium-range SAM' },
  { item: 'Patriot PAC-3 MSE', type: 'defense', unitCostUsd: 4_000_000, category: 'Long-range SAM' },
  { item: 'SM-6 Standard', type: 'defense', unitCostUsd: 4_300_000, category: 'Naval SAM' },

  // Targets
  { item: 'Infantry Fighting Vehicle', type: 'target', unitCostUsd: 500_000, category: 'Armored Vehicle' },
  { item: 'Self-propelled Howitzer', type: 'target', unitCostUsd: 3_000_000, category: 'Artillery' },
  { item: 'T-72 Main Battle Tank', type: 'target', unitCostUsd: 1_500_000, category: 'Armored Vehicle' },
  { item: 'Radar Station', type: 'target', unitCostUsd: 10_000_000, category: 'Air Defense' },
  { item: 'S-300 SAM System', type: 'target', unitCostUsd: 115_000_000, category: 'Air Defense' },
  { item: 'Frigate (Warship)', type: 'target', unitCostUsd: 300_000_000, category: 'Naval' },
  { item: 'Cruiser Moskva', type: 'target', unitCostUsd: 750_000_000, category: 'Naval' },
]
