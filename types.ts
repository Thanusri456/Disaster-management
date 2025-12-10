export enum DisasterType {
  FLOOD = 'Flood',
  CYCLONE = 'Cyclone',
  LANDSLIDE = 'Landslide',
  HEATWAVE = 'Heatwave',
  NONE = 'None'
}

export enum Severity {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface District {
  id: string;
  name: string;
  coordinates: Coordinates;
  riskLevel: Severity;
  activeDisasters: DisasterType[];
  rainfall: number; // mm
  windSpeed: number; // km/h
  resourcesAvailable: number; // percentage
  population: number;
}

export interface SOSRequest {
  id: string;
  timestamp: Date;
  location: Coordinates;
  status: 'PENDING' | 'RESCUED' | 'IN_PROGRESS';
  userId: string;
  message: string;
}

export interface Resource {
  id: string;
  type: 'FOOD' | 'MEDICAL' | 'RESCUE_TEAM' | 'BOAT' | 'VEHICLE';
  location: string; // District Name
  quantity: number;
  status: 'AVAILABLE' | 'DEPLOYED';
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  district: string;
  timestamp: Date;
  verified: boolean;
  source: string;
}

export interface DamageReport {
  structuralDamage: string;
  estimatedCost: string;
  priorityLevel: string;
  humanPresenceDetected: boolean;
  summary: string;
}
