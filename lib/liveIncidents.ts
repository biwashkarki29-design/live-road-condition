import { type Incident, type IncidentType } from './incidents';

const KATHMANDU_COORDS = { lat: 27.7172, lng: 85.324 };
const CACHE_TTL_MS = 90 * 1000;

interface HighwayHint {
  name: string;
  section: string;
  aliases: string[];
  lat: number;
  lng: number;
  alternativeRoute: string;
}

const highwayHints: HighwayHint[] = [
  {
    name: 'Prithvi Highway',
    section: 'Mugling-Narayanghat',
    aliases: ['prithvi', 'mugling', 'narayanghat', 'dumre'],
    lat: 27.9745,
    lng: 84.5305,
    alternativeRoute: 'Trishuli-Benighat road',
  },
  {
    name: 'BP Highway',
    section: 'Pathalaiya-Hetauda',
    aliases: ['bp highway', 'pathalaiya', 'hetauda', 'banepa', 'bardibas'],
    lat: 27.442,
    lng: 85.0415,
    alternativeRoute: 'Sindhuli-Kathmandu alternate road',
  },
  {
    name: 'Mahendra Highway',
    section: 'Bardibas-Janakpur',
    aliases: ['mahendra', 'east west', 'janakpur', 'bardibas', 'butwal'],
    lat: 26.7268,
    lng: 86.2633,
    alternativeRoute: 'Local service road through Bardibas',
  },
  {
    name: 'Tribhuvan Highway',
    section: 'Kathmandu-Birgunj old road',
    aliases: ['tribhuvan', 'thankot', 'naubise', 'birgunj', 'old road'],
    lat: 27.5907,
    lng: 85.2796,
    alternativeRoute: 'Prithvi Highway detour via Dharke',
  },
  {
    name: 'Arniko Highway',
    section: 'Kathmandu-Dhulikhel',
    aliases: ['arniko', 'bhaktapur', 'dhulikhel', 'kodari'],
    lat: 27.6266,
    lng: 85.556,
    alternativeRoute: 'Kavre feeder roads',
  },
];

interface CachedResult {
  expiresAt: number;
  incidents: Incident[];
}

let cache: CachedResult | null = null;

function parseDate(input: unknown): number {
  if (typeof input !== 'string') {
    return 0;
  }
  const time = Date.parse(input);
  return Number.isFinite(time) ? time : 0;
}

function toIsoOrNow(input: string): string {
  const time = Date.parse(input);
  if (!Number.isFinite(time)) {
    return new Date().toISOString();
  }
  return new Date(time).toISOString();
}

function hostFromUrl(input: string): string {
  try {
    return new URL(input).hostname;
  } catch {
    return 'external-feed';
  }
}

function normalizeIncidentType(text: string): IncidentType {
  const lower = text.toLowerCase();
  if (/(landslide|mudslide|rockfall|slope)/i.test(lower)) {
    return 'landslide';
  }
  if (/(accident|collision|crash|injured|fatal)/i.test(lower)) {
    return 'accident';
  }
  if (/(closed|closure|blocked|flood|washout|strike|protest|detour)/i.test(lower)) {
    return 'closure';
  }
  return 'construction';
}

function normalizeSeverity(text: string): Incident['severity'] {
  const lower = text.toLowerCase();
  if (/(severe|major|extreme|blocked|closed|fatal|high|red alert)/i.test(lower)) {
    return 'severe';
  }
  if (/(moderate|slow|lane|warning|orange|medium)/i.test(lower)) {
    return 'medium';
  }
  return 'low';
}

function statusFromSeverity(severity: Incident['severity']): Incident['status'] {
  if (severity === 'severe') {
    return 'blocked';
  }
  if (severity === 'medium') {
    return 'single lane';
  }
  return 'clearing';
}

function delayFromSeverity(severity: Incident['severity']): number {
  if (severity === 'severe') {
    return 120;
  }
  if (severity === 'medium') {
    return 45;
  }
  return 20;
}

function stripTags(value: string): string {
  return value.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractTag(block: string, tag: string): string {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return match?.[1] ? stripTags(match[1]) : '';
}

function guessHighway(text: string): HighwayHint {
  const lower = text.toLowerCase();
  return (
    highwayHints.find((hint) => hint.aliases.some((alias) => lower.includes(alias))) ?? {
      name: 'Tribhuvan Highway',
      section: 'Kathmandu Valley approach',
      aliases: [],
      lat: KATHMANDU_COORDS.lat,
      lng: KATHMANDU_COORDS.lng,
      alternativeRoute: 'Follow local traffic advisories',
    }
  );
}

function toRssIncident(feedUrl: string, itemBlock: string): Incident | null {
  const title = extractTag(itemBlock, 'title');
  const description = extractTag(itemBlock, 'description') || extractTag(itemBlock, 'summary');
  const link = extractTag(itemBlock, 'link');
  const publishedAt = extractTag(itemBlock, 'pubDate') || extractTag(itemBlock, 'published') || new Date().toISOString();
  const fullText = `${title} ${description}`;
  const hasRoadSignal = /(road|highway|landslide|traffic|bridge|closure|accident|slope|flood)/i.test(fullText);
  const hasNepalSignal = /(nepal|kathmandu|pokhara|chitwan|hetauda|janakpur|butwal|sindhuli|mugling|narayanghat|dhulikhel)/i.test(fullText);

  if (!title || !hasRoadSignal || !hasNepalSignal) {
    return null;
  }

  const highway = guessHighway(fullText);
  const incidentType = normalizeIncidentType(fullText);
  const severity = normalizeSeverity(fullText);
  const idSeed = `${feedUrl}|${title}|${publishedAt}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 80);

  return {
    id: `LIVE-RSS-${idSeed}`,
    type: incidentType,
    severity,
    highway: highway.name,
    section: highway.section,
    lat: highway.lat,
    lng: highway.lng,
    reportedAt: toIsoOrNow(publishedAt),
    status: statusFromSeverity(severity),
    delayMinutes: delayFromSeverity(severity),
    source: link ? `${hostFromUrl(feedUrl)} RSS (${link})` : `${hostFromUrl(feedUrl)} RSS`,
    description: description || title,
    alternativeRoute: highway.alternativeRoute,
  };
}

async function fetchRssIncidents(): Promise<Incident[]> {
  const configuredUrls = (process.env.LIVE_FEED_URLS ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

  if (configuredUrls.length === 0) {
    return [];
  }

  const responses = await Promise.allSettled(
    configuredUrls.map(async (feedUrl) => {
      const response = await fetch(feedUrl, {
        headers: {
          'User-Agent': 'NepalRoadWatch/1.0',
        },
        next: { revalidate: 120 },
      });
      if (!response.ok) {
        throw new Error(`Feed ${feedUrl} returned ${response.status}`);
      }

      const xml = await response.text();
      const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) ?? xml.match(/<entry[\s\S]*?<\/entry>/gi) ?? [];
      return blocks
        .map((block) => toRssIncident(feedUrl, block))
        .filter((incident): incident is Incident => Boolean(incident));
    })
  );

  return responses.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));
}

async function fetchWeatherIncidents(): Promise<Incident[]> {
  const now = new Date();
  const incidents: Incident[] = [];

  const weatherChecks = await Promise.allSettled(
    highwayHints.map(async (highway) => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${highway.lat}&longitude=${highway.lng}&current=rain,precipitation&timezone=Asia/Kathmandu`;
      const response = await fetch(url, { next: { revalidate: 120 } });
      if (!response.ok) {
        throw new Error(`Weather returned ${response.status}`);
      }
      const payload = (await response.json()) as {
        current?: {
          rain?: number;
          precipitation?: number;
        };
      };
      const rain = payload.current?.rain ?? payload.current?.precipitation ?? 0;
      return { highway, rain };
    })
  );

  weatherChecks.forEach((result) => {
    if (result.status !== 'fulfilled') {
      return;
    }
    const { highway, rain } = result.value;
    if (rain < 2) {
      return;
    }

    const severity: Incident['severity'] = rain >= 12 ? 'severe' : rain >= 6 ? 'medium' : 'low';
    const idHour = now.toISOString().slice(0, 13).replace(/[:T]/g, '');
    incidents.push({
      id: `LIVE-WX-${highway.name.replace(/[^A-Za-z0-9]+/g, '-').toUpperCase()}-${idHour}`,
      type: 'landslide',
      severity,
      highway: highway.name,
      section: highway.section,
      lat: highway.lat,
      lng: highway.lng,
      reportedAt: now.toISOString(),
      status: statusFromSeverity(severity),
      delayMinutes: delayFromSeverity(severity),
      source: 'Open-Meteo live weather',
      description: `Rainfall ${rain.toFixed(1)} mm/hr near ${highway.section}; landslide and debris risk elevated.`,
      alternativeRoute: highway.alternativeRoute,
    });
  });

  return incidents;
}

async function fetchEarthquakeIncidents(): Promise<Incident[]> {
  const response = await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson', {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`USGS returned ${response.status}`);
  }

  const payload = (await response.json()) as {
    features?: Array<{
      id?: string;
      properties?: {
        mag?: number;
        place?: string;
        time?: number;
      };
      geometry?: {
        coordinates?: [number, number];
      };
    }>;
  };

  const features = payload.features ?? [];
  return features
    .filter((feature) => {
      const coords = feature.geometry?.coordinates;
      const mag = feature.properties?.mag ?? 0;
      if (!coords || coords.length < 2 || mag < 4) {
        return false;
      }
      const [lng, lat] = coords;
      return lat >= 25.5 && lat <= 31 && lng >= 79.5 && lng <= 89.5;
    })
    .slice(0, 12)
    .map((feature) => {
      const [lng, lat] = feature.geometry?.coordinates ?? [KATHMANDU_COORDS.lng, KATHMANDU_COORDS.lat];
      const place = feature.properties?.place ?? 'Nepal';
      const magnitude = feature.properties?.mag ?? 4;
      const nearest = guessHighway(place);
      const severity: Incident['severity'] = magnitude >= 5.8 ? 'severe' : magnitude >= 5 ? 'medium' : 'low';

      return {
        id: `LIVE-USGS-${feature.id ?? `${lat}-${lng}`}`,
        type: 'closure',
        severity,
        highway: nearest.name,
        section: `Near ${place}`,
        lat,
        lng,
        reportedAt: new Date(feature.properties?.time ?? Date.now()).toISOString(),
        status: statusFromSeverity(severity),
        delayMinutes: delayFromSeverity(severity) + 10,
        source: 'USGS Earthquake Hazards Program',
        description: `M${magnitude.toFixed(1)} earthquake detected near ${place}; check for temporary road inspections and closures.`,
        alternativeRoute: nearest.alternativeRoute,
      };
    });
}

function dedupeIncidents(items: Incident[]): Incident[] {
  const seen = new Set<string>();
  const deduped: Incident[] = [];
  for (const item of items) {
    const key = `${item.type}|${item.highway}|${item.section}|${item.reportedAt.slice(0, 16)}|${item.source}`;
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    deduped.push(item);
  }
  return deduped;
}

async function loadLiveIncidents(): Promise<Incident[]> {
  const resultSets = await Promise.allSettled([fetchWeatherIncidents(), fetchEarthquakeIncidents(), fetchRssIncidents()]);
  const liveIncidents = resultSets.flatMap((result) => (result.status === 'fulfilled' ? result.value : []));

  const merged = dedupeIncidents(liveIncidents).sort(
    (a, b) => parseDate(b.reportedAt) - parseDate(a.reportedAt)
  );

  return merged;
}

export async function getLiveIncidents(forceRefresh = false): Promise<Incident[]> {
  const now = Date.now();
  if (!forceRefresh && cache && cache.expiresAt > now) {
    return cache.incidents;
  }

  const incidents = await loadLiveIncidents();
  cache = {
    incidents,
    expiresAt: now + CACHE_TTL_MS,
  };
  return incidents;
}
