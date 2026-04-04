export type IncidentType = 'landslide' | 'construction' | 'accident' | 'closure';

type IncidentStatus = 'blocked' | 'single lane' | 'clearing';

export interface Incident {
  id: string;
  type: IncidentType;
  severity: 'low' | 'medium' | 'severe';
  highway: string;
  section: string;
  lat: number;
  lng: number;
  reportedAt: string;
  status: IncidentStatus;
  delayMinutes: number;
  source: string;
  description: string;
  alternativeRoute: string;
}

export const incidents: Incident[] = [
  {
    id: 'INC-2025-00412',
    type: 'landslide',
    severity: 'severe',
    highway: 'Prithvi Highway',
    section: 'Mugling–Narayanghat',
    lat: 27.9745,
    lng: 84.5305,
    reportedAt: '2025-07-14T08:22:00Z',
    status: 'blocked',
    delayMinutes: 180,
    source: 'crowdsourced + NDRRMA',
    description: 'Large landslide blocking both lanes near km 117.',
    alternativeRoute: 'Trishuli–Benighat road',
  },
  {
    id: 'INC-2025-00413',
    type: 'construction',
    severity: 'medium',
    highway: 'BP Highway',
    section: 'Pathalaiya–Hetauda',
    lat: 27.4420,
    lng: 85.0415,
    reportedAt: '2025-07-14T09:00:00Z',
    status: 'single lane',
    delayMinutes: 45,
    source: 'Department of Roads',
    description: 'Road widening work causing alternating traffic control.',
    alternativeRoute: 'Sundarijal–Chitwan bypass',
  },
  {
    id: 'INC-2025-00414',
    type: 'accident',
    severity: 'medium',
    highway: 'Mahendra Highway',
    section: 'Bardibas–Janakpur',
    lat: 26.7268,
    lng: 86.2633,
    reportedAt: '2025-07-14T10:12:00Z',
    status: 'clearing',
    delayMinutes: 25,
    source: 'crowd',
    description: 'Minor collision; cleanup crews on site.',
    alternativeRoute: 'Local service road through Bardibas',
  },
  {
    id: 'INC-2025-00415',
    type: 'closure',
    severity: 'severe',
    highway: 'Tribhuvan Highway',
    section: 'Kathmandu–Birgunj old road',
    lat: 27.5907,
    lng: 85.2796,
    reportedAt: '2025-07-14T08:45:00Z',
    status: 'blocked',
    delayMinutes: 120,
    source: 'DHM',
    description: 'River washout under the bridge forcing full closure.',
    alternativeRoute: 'Old highway detour via Dharke',
  },
];
