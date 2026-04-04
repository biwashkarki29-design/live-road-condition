import { NextResponse } from 'next/server';
import { incidents } from '../../../../lib/incidents';

interface Params {
  params: {
    id: string;
  };
}

export async function GET(_request: Request, { params }: Params) {
  const incident = incidents.find((item) => item.id === params.id);
  if (!incident) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
  return NextResponse.json(incident);
}
