import { NextResponse } from 'next/server';
import { getLiveIncidents } from '../../../../lib/liveIncidents';

interface Params {
  params: {
    id: string;
  };
}

export async function GET(_request: Request, { params }: Params) {
  const incidents = await getLiveIncidents();
  const incident = incidents.find((item) => item.id === params.id);
  if (!incident) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(incident);
}
