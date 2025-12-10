import { District, Severity, DisasterType } from './types';

// Center of Andhra Pradesh
export const AP_CENTER: [number, number] = [15.9129, 79.7400];
export const AP_BOUNDS: [[number, number], [number, number]] = [
  [12.6, 76.8], // Southwest
  [19.1, 84.8]  // Northeast
];

export const MOCK_DISTRICTS: District[] = [
  {
    id: 'vizag',
    name: 'Visakhapatnam',
    coordinates: { lat: 17.6868, lng: 83.2185 },
    riskLevel: Severity.MODERATE,
    activeDisasters: [DisasterType.CYCLONE],
    rainfall: 45,
    windSpeed: 65,
    resourcesAvailable: 80,
    population: 2300000
  },
  {
    id: 'vijayawada',
    name: 'Vijayawada',
    coordinates: { lat: 16.5062, lng: 80.6480 },
    riskLevel: Severity.HIGH,
    activeDisasters: [DisasterType.FLOOD],
    rainfall: 120,
    windSpeed: 30,
    resourcesAvailable: 60,
    population: 1700000
  },
  {
    id: 'tirupati',
    name: 'Tirupati',
    coordinates: { lat: 13.6288, lng: 79.4192 },
    riskLevel: Severity.LOW,
    activeDisasters: [],
    rainfall: 10,
    windSpeed: 15,
    resourcesAvailable: 90,
    population: 460000
  },
  {
    id: 'kakinada',
    name: 'Kakinada',
    coordinates: { lat: 16.9891, lng: 82.2475 },
    riskLevel: Severity.HIGH,
    activeDisasters: [DisasterType.CYCLONE],
    rainfall: 80,
    windSpeed: 95,
    resourcesAvailable: 40,
    population: 312000
  },
  {
    id: 'guntur',
    name: 'Guntur',
    coordinates: { lat: 16.3067, lng: 80.4365 },
    riskLevel: Severity.MODERATE,
    activeDisasters: [DisasterType.FLOOD],
    rainfall: 95,
    windSpeed: 25,
    resourcesAvailable: 70,
    population: 743000
  },
  {
    id: 'nellore',
    name: 'Nellore',
    coordinates: { lat: 14.4426, lng: 79.9865 },
    riskLevel: Severity.LOW,
    activeDisasters: [],
    rainfall: 15,
    windSpeed: 20,
    resourcesAvailable: 85,
    population: 600000
  },
  {
    id: 'kurnool',
    name: 'Kurnool',
    coordinates: { lat: 15.8281, lng: 78.0373 },
    riskLevel: Severity.LOW,
    activeDisasters: [],
    rainfall: 5,
    windSpeed: 10,
    resourcesAvailable: 95,
    population: 480000
  },
  {
    id: 'srikakulam',
    name: 'Srikakulam',
    coordinates: { lat: 18.3000, lng: 83.9000 },
    riskLevel: Severity.HIGH,
    activeDisasters: [DisasterType.CYCLONE],
    rainfall: 110,
    windSpeed: 80,
    resourcesAvailable: 50,
    population: 150000
  }
];

export const MOCK_ALERTS = [
  {
    id: '1',
    title: 'Cyclone Alert: Northern Coast',
    description: 'IMD predicts heavy landfall near Visakhapatnam in next 24 hours. Wind speeds may reach 100kmph.',
    severity: Severity.CRITICAL,
    district: 'Visakhapatnam',
    timestamp: new Date(),
    verified: true,
    source: 'IMD & AP Disaster Management'
  },
  {
    id: '2',
    title: 'Flash Flood Warning',
    description: 'Krishna river levels rising rapidly due to upstream discharge. Low-lying areas in Vijayawada to evacuate.',
    severity: Severity.HIGH,
    district: 'Vijayawada',
    timestamp: new Date(Date.now() - 3600000),
    verified: true,
    source: 'State Control Room'
  }
];
