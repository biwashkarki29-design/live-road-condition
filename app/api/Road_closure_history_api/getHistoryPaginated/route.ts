import { NextResponse } from 'next/server';
import { type Incident, type IncidentType } from '../../../../lib/incidents';
import { getLiveIncidents } from '../../../../lib/liveIncidents';

export const dynamic = 'force-dynamic';

type IncidentStatus = Incident['status'];
type IncidentSeverity = Incident['severity'];

interface HistoryItem {
  id: string;
  highway: string;
  section: string;
  type: IncidentType;
  status: IncidentStatus;
  severity: IncidentSeverity;
  reportedAt: string;
  delayMinutes: number;
  source: string;
  description: string;
  alternativeRoute: string;
  latitude: number;
  longitude: number;
}

function parsePositiveInt(value: string | null, fallback: number): number {
  if (!value) {
    return fallback;
  }
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return parsed;
}

function parseTime(value: string | null): number | null {
  if (!value) {
    return null;
  }
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) {
    return null;
  }
  return parsed;
}

function matchesFilters(incident: Incident, searchParams: URLSearchParams): boolean {
  const highway = searchParams.get('highway')?.trim().toLowerCase();
  const type = searchParams.get('type')?.trim().toLowerCase();
  const status = searchParams.get('status')?.trim().toLowerCase();
  const severity = searchParams.get('severity')?.trim().toLowerCase();
  const fromTime = parseTime(searchParams.get('from'));
  const toTime = parseTime(searchParams.get('to'));

  if (highway && !incident.highway.toLowerCase().includes(highway)) {
    return false;
  }
  if (type && incident.type.toLowerCase() !== type) {
    return false;
  }
  if (status && incident.status.toLowerCase() !== status) {
    return false;
  }
  if (severity && incident.severity.toLowerCase() !== severity) {
    return false;
  }

  const incidentTime = Date.parse(incident.reportedAt);
  if (fromTime !== null && Number.isFinite(incidentTime) && incidentTime < fromTime) {
    return false;
  }
  if (toTime !== null && Number.isFinite(incidentTime) && incidentTime > toTime) {
    return false;
  }
  return true;
}

function toHistoryItem(incident: Incident): HistoryItem {
  return {
    id: incident.id,
    highway: incident.highway,
    section: incident.section,
    type: incident.type,
    status: incident.status,
    severity: incident.severity,
    reportedAt: incident.reportedAt,
    delayMinutes: incident.delayMinutes,
    source: incident.source,
    description: incident.description,
    alternativeRoute: incident.alternativeRoute,
    latitude: incident.lat,
    longitude: incident.lng,
  };
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const page = parsePositiveInt(url.searchParams.get('page'), 1);
    const pageSize = Math.min(parsePositiveInt(url.searchParams.get('pageSize'), 20), 100);

    const incidents = await getLiveIncidents();
    const closureHistory = incidents
      .filter((incident) => incident.type === 'closure' || incident.type === 'landslide' || incident.status === 'blocked')
      .filter((incident) => matchesFilters(incident, url.searchParams))
      .sort((a, b) => Date.parse(b.reportedAt) - Date.parse(a.reportedAt))
      .map(toHistoryItem);

    const totalItems = closureHistory.length;
    const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / pageSize);
    const safePage = totalPages === 0 ? 1 : Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const data = closureHistory.slice(start, start + pageSize);

    return NextResponse.json(
      {
        success: true,
        pagination: {
          page: safePage,
          pageSize,
          totalItems,
          totalPages,
          hasNext: safePage < totalPages,
          hasPrev: safePage > 1 && totalPages > 0,
        },
        filters: {
          highway: url.searchParams.get('highway') ?? null,
          type: url.searchParams.get('type') ?? null,
          status: url.searchParams.get('status') ?? null,
          severity: url.searchParams.get('severity') ?? null,
          from: url.searchParams.get('from') ?? null,
          to: url.searchParams.get('to') ?? null,
        },
        updatedAt: new Date().toISOString(),
        data,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('getHistoryPaginated error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to fetch road closure history right now.',
        data: [],
      },
      { status: 503 }
    );
  }
}
