import { NextResponse } from 'next/server';
import { type Incident } from '../../../lib/incidents';
import { getLiveIncidents } from '../../../lib/liveIncidents';

// Fetch current incidents (including dynamic ones)
async function getIncidents() {
  return getLiveIncidents();
}

// Haversine distance calculation
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Geocode a place using Nominatim
async function geocodePlace(place: string): Promise<{ lat: number; lng: number } | null> {
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)},Nepal&limit=1`, {
      headers: {
        'User-Agent': 'NepalRoadWatch/1.0',
      },
    });
    const data = await response.json();
    if (data.length > 0) {
      return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    }
  } catch (error) {
    console.error('Geocoding error:', error);
  }
  return null;
}

export async function POST(request: Request) {
  const body = await request.json();
  const { origin, destination } = body;

  // Geocode origin and destination
  const originCoords = await geocodePlace(origin);
  const destCoords = await geocodePlace(destination);

  if (!originCoords || !destCoords) {
    return NextResponse.json({
      success: false,
      message: 'Could not geocode origin or destination.',
    });
  }

  // Get current incidents
  const incidents = await getIncidents();

  // Find incidents within 30km of the route (simple approximation)
  const routeIncidents = incidents.filter((incident: Incident) => {
    const distToOrigin = haversineDistance(incident.lat, incident.lng, originCoords.lat, originCoords.lng);
    const distToDest = haversineDistance(incident.lat, incident.lng, destCoords.lat, destCoords.lng);
    // If incident is closer to both points than the direct distance, consider it on route
    const directDist = haversineDistance(originCoords.lat, originCoords.lng, destCoords.lat, destCoords.lng);
    return distToOrigin < directDist + 30 && distToDest < directDist + 30; // 30km buffer
  });

  if (routeIncidents.length > 0) {
    const totalDelay = routeIncidents.reduce((sum: number, inc: Incident) => sum + inc.delayMinutes, 0);
    const status = routeIncidents.some((inc: Incident) => inc.status === 'blocked') ? 'blocked' : 'slow';
    const message = `Route impacted by ${routeIncidents.length} incident(s). Estimated delay: +${totalDelay} minutes.`;

    return NextResponse.json({
      success: true,
      origin,
      destination,
      status,
      message,
      incidents: routeIncidents,
      estimatedDelay: totalDelay,
    });
  } else {
    return NextResponse.json({
      success: true,
      origin,
      destination,
      status: 'clear',
      message: 'No active incidents found on the requested route.',
      incidents: [],
      estimatedDelay: 0,
    });
  }
}
