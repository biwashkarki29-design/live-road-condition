import { NextResponse } from 'next/server';
import { type Incident } from '../../../../lib/incidents';
import { getLiveIncidents } from '../../../../lib/liveIncidents';

interface ClosureMapPoint {
  id: string;
  latitude: number;
  longitude: number;
  highway: string;
  section: string;
  closureType: Incident['type'];
  status: Incident['status'];
  severity: Incident['severity'];
  delayMinutes: number;
  reportedAt: string;
  source: string;
  description: string;
  alternativeRoute: string;
}

function isClosureLikeIncident(incident: Incident): boolean {
  return (
    incident.type === 'closure' ||
    incident.type === 'landslide' ||
    incident.status === 'blocked'
  );
}

export async function GET() {
  try {
    const incidents = await getLiveIncidents();
    const points: ClosureMapPoint[] = incidents
      .filter(isClosureLikeIncident)
      .map((incident) => ({
        id: incident.id,
        latitude: incident.lat,
        longitude: incident.lng,
        highway: incident.highway,
        section: incident.section,
        closureType: incident.type,
        status: incident.status,
        severity: incident.severity,
        delayMinutes: incident.delayMinutes,
        reportedAt: incident.reportedAt,
        source: incident.source,
        description: incident.description,
        alternativeRoute: incident.alternativeRoute,
      }));

    return NextResponse.json(
      {
        success: true,
        count: points.length,
        updatedAt: new Date().toISOString(),
        data: points,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('getRoadClosureMapData error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to fetch road closure map data right now.',
        data: [],
      },
      { status: 503 }
    );
  }
}
