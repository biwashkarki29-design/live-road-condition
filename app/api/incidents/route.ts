import { NextResponse } from 'next/server';
import { getLiveIncidents } from '../../../lib/liveIncidents';

export async function GET() {
  try {
    const incidents = await getLiveIncidents();
    return NextResponse.json(incidents, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Live incident aggregation error:', error);
    return NextResponse.json(
      { error: 'Unable to fetch live incidents right now.' },
      {
        status: 503,
      }
    );
  }
}
