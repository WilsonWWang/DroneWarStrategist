export type DroneType = 'UCAV' | 'ISR' | 'Loitering' | 'FPV' | 'Naval' | 'Cargo';
export type DroneRole = 'Strike' | 'SEAD' | 'Recon' | 'Kamikaze' | 'EW' | 'Decoy' | 'Anti-Ship' | 'CAS';
export type TerrainType = 'urban' | 'open_steppe' | 'maritime' | 'mountain' | 'forest' | 'desert' | 'island';
export type JammingSusceptibility = 'low' | 'medium' | 'high';
export type RadarCrossSection = 'very_low' | 'low' | 'medium';
export type Outcome = 'decisive_victory' | 'tactical_success' | 'stalemate' | 'pyrrhic_victory' | 'ongoing';
export type LessonCategory = 'tactical' | 'strategic' | 'logistical' | 'technological' | 'economic';
export type Importance = 'critical' | 'high' | 'medium';

export interface DroneSpec {
  id: string;
  name: string;
  designation: string;
  manufacturer: string;
  countryOfOrigin: string;
  operators: string[];
  type: DroneType;
  roles: DroneRole[];
  specs: {
    wingspanM: number;
    lengthM: number;
    mtowKg: number;
    payloadKg: number;
    maxSpeedKmh: number;
    cruiseSpeedKmh: number;
    rangeKm: number;
    enduranceHours: number;
    ceilingM: number;
    propulsion: string;
    guidance: string[];
    warheadKg?: number;
    warheadType?: string;
  };
  costs: {
    unitCostUsd: number;
    costPerFlightHourUsd?: number;
  };
  combatRecord: {
    firstCombatUse: string;
    notableEngagements: string[];
  };
  countermeasures: {
    vulnerabilities: string[];
    effectiveDefenses: string[];
    jammingSusceptibility: JammingSusceptibility;
    radarCrossSection: RadarCrossSection;
  };
  description: string;
}

export interface DroneDeployment {
  droneId: string;
  quantity: number;
  role: string;
}

export interface CostAnalysis {
  attackCostUsd: number;
  defenseCostUsd: number;
  ratio: string;
  description: string;
}

export interface Source {
  title: string;
  url: string;
}

export interface OperationPhase {
  name: string;
  description: string;
  durationHours?: number;
}

export interface Operation {
  id: string;
  name: string;
  conflictId: string;
  dateStart: string;
  dateEnd?: string;
  location: {
    name: string;
    coordinates: [number, number];
    theater: string;
    terrainTypes: TerrainType[];
  };
  dronesEmployed: DroneDeployment[];
  phases?: OperationPhase[];
  analysis: {
    strategicSignificance: string;
    tacticalInnovation: string;
    terrainAdvantage: string;
    weatherNotes: string;
    costAnalysis: CostAnalysis;
    lessonsLearned: string[];
  };
  outcome: Outcome;
  sources: Source[];
  description: string;
}

export interface Conflict {
  id: string;
  name: string;
  dateRange: string;
  region: string;
  description: string;
  operationIds: string[];
  keyDrones: string[];
  summary: string;
}

export interface LessonLearned {
  id: string;
  title: string;
  description: string;
  conflictIds: string[];
  droneIds: string[];
  category: LessonCategory;
  importance: Importance;
}

export interface CostComparisonItem {
  item: string;
  type: 'drone' | 'defense' | 'target';
  unitCostUsd: number;
  category: string;
}
