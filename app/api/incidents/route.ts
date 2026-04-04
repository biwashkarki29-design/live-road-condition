import { NextResponse } from 'next/server';
import { incidents as staticIncidents } from '../../../lib/incidents';

export async function GET() {
  // Fetch real weather data for Kathmandu
  let rainAmount = 0;
  try {
    const weatherResponse = await fetch('https://api.open-meteo.com/v1/forecast?latitude=27.7&longitude=85.3&current=rain&timezone=Asia/Kathmandu');
    const weatherData = await weatherResponse.json();
    rainAmount = weatherData.current?.rain || 0;
  } catch (error) {
    console.error('Weather fetch error:', error);
  }

  // Add virtual incidents based on real weather
  const dynamicIncidents = [...staticIncidents];
  if (rainAmount > 5) { // High rain, add landslide risk
    dynamicIncidents.push({
      id: 'DYNAMIC-RAIN-001',
      type: 'landslide',
      severity: 'medium',
      highway: 'Prithvi Highway',
      section: 'Kathmandu–Mugling',
      lat: 27.8,
      lng: 85.2,
      reportedAt: new Date().toISOString(),
      status: 'clearing',
      delayMinutes: 30,
      source: 'Weather monitoring',
      description: `Heavy rain (${rainAmount}mm) increasing landslide risk.`,
      alternativeRoute: 'Monitor conditions',
    });
  }

  return NextResponse.json(dynamicIncidents);
}
