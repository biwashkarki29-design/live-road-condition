import { NextResponse } from 'next/server';
import { type Incident } from '../../../../lib/incidents';
import { getLiveIncidents } from '../../../../lib/liveIncidents';

export const dynamic = 'force-dynamic';

interface MarqueeItem {
  id: string;
  headline: string;
  highway: string;
  section: string;
  severity: Incident['severity'];
  status: Incident['status'];
  reportedAt: string;
  delayMinutes: number;
  source: string;
}

function parseLimit(value: string | null): number {
  if (!value) {
    return 12;
  }
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 12;
  }
  return Math.min(parsed, 50);
}

function priorityScore(incident: Incident): number {
  let score = 0;
  if (incident.status === 'blocked') score += 50;
  if (incident.type === 'closure') score += 35;
  if (incident.type === 'landslide') score += 25;
  if (incident.severity === 'severe') score += 20;
  if (incident.severity === 'medium') score += 10;
  return score + Math.min(incident.delayMinutes, 180);
}

function toHeadline(incident: Incident): string {
  return `${incident.highway}: ${incident.section} - ${incident.description}`;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const limit = parseLimit(url.searchParams.get('limit'));

    const incidents = await getLiveIncidents();
    const marqueeData: MarqueeItem[] = incidents
      .filter((incident) => incident.type === 'closure' || incident.type === 'landslide' || incident.status === 'blocked')
      .sort((a, b) => {
        const scoreDiff = priorityScore(b) - priorityScore(a);
        if (scoreDiff !== 0) {
          return scoreDiff;
        }
        return Date.parse(b.reportedAt) - Date.parse(a.reportedAt);
      })
      .slice(0, limit)
      .map((incident) => ({
        id: incident.id,
        headline: toHeadline(incident),
        highway: incident.highway,
        section: incident.section,
        severity: incident.severity,
        status: incident.status,
        reportedAt: incident.reportedAt,
        delayMinutes: incident.delayMinutes,
        source: incident.source,
      }));

    return NextResponse.json(
      {
        success: true,
        count: marqueeData.length,
        updatedAt: new Date().toISOString(),
        data: marqueeData,
      },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (error) {
    console.error('getMarqueeData error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to fetch marquee data right now.',
        data: [],
      },
      { status: 503 }
    );
  }
}
