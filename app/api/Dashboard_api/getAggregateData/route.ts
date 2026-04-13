import { NextResponse } from 'next/server';
import { type Incident } from '../../../../lib/incidents';
import { getLiveIncidents } from '../../../../lib/liveIncidents';

export const dynamic = 'force-dynamic';

type Severity = Incident['severity'];
type Status = Incident['status'];
type Type = Incident['type'];

function countBy<T extends string>(items: Incident[], pick: (incident: Incident) => T): Record<T, number> {
  return items.reduce((acc, incident) => {
    const key = pick(incident);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {} as Record<T, number>);
}

function sumDelay(items: Incident[]): number {
  return items.reduce((sum, item) => sum + item.delayMinutes, 0);
}

export async function GET() {
  try {
    const incidents = await getLiveIncidents();
    const activeIncidents = incidents.filter((incident) => incident.status !== 'clearing');
    const blockedIncidents = incidents.filter((incident) => incident.status === 'blocked');
    const closureLikeIncidents = incidents.filter(
      (incident) => incident.type === 'closure' || incident.type === 'landslide' || incident.status === 'blocked'
    );

    const byHighwayMap = incidents.reduce<Record<string, { incidents: number; totalDelay: number }>>((acc, incident) => {
      const key = incident.highway;
      if (!acc[key]) {
        acc[key] = { incidents: 0, totalDelay: 0 };
      }
      acc[key].incidents += 1;
      acc[key].totalDelay += incident.delayMinutes;
      return acc;
    }, {});

    const topImpactedHighways = Object.entries(byHighwayMap)
      .map(([highway, value]) => ({
        highway,
        incidents: value.incidents,
        totalDelayMinutes: value.totalDelay,
      }))
      .sort((a, b) => {
        if (b.incidents !== a.incidents) {
          return b.incidents - a.incidents;
        }
        return b.totalDelayMinutes - a.totalDelayMinutes;
      })
      .slice(0, 5);

    const reportedTimes = incidents
      .map((incident) => Date.parse(incident.reportedAt))
      .filter((value) => Number.isFinite(value))
      .sort((a, b) => b - a);

    const latestReportedAt = reportedTimes.length > 0 ? new Date(reportedTimes[0]).toISOString() : null;

    return NextResponse.json(
      {
        success: true,
        updatedAt: new Date().toISOString(),
        summary: {
          totalIncidents: incidents.length,
          activeIncidents: activeIncidents.length,
          blockedIncidents: blockedIncidents.length,
          closureLikeIncidents: closureLikeIncidents.length,
          totalDelayMinutes: sumDelay(incidents),
          avgDelayMinutes: incidents.length > 0 ? Math.round(sumDelay(incidents) / incidents.length) : 0,
          latestReportedAt,
        },
        breakdown: {
          bySeverity: countBy<Severity>(incidents, (incident) => incident.severity),
          byStatus: countBy<Status>(incidents, (incident) => incident.status),
          byType: countBy<Type>(incidents, (incident) => incident.type),
        },
        topImpactedHighways,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('getAggregateData error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to fetch dashboard aggregate data right now.',
      },
      { status: 503 }
    );
  }
}
