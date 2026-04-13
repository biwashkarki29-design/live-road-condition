"use client";

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Incident, type IncidentType } from '../lib/incidents';
import { IncidentFeed } from '../components/IncidentFeed';
import { FilterPill } from '../components/FilterPill';
import { RouteChecker } from '../components/RouteChecker';
import { useLanguage } from '../components/LanguageContext';

const filterTypes: IncidentType[] = ['landslide', 'construction', 'accident', 'closure'];

const statusLabel = (language: 'en' | 'ne'): Record<IncidentType, string> => ({
  landslide: language === 'en' ? 'Landslides' : 'पहिरो',
  construction: language === 'en' ? 'Construction' : 'निर्माण',
  accident: language === 'en' ? 'Accidents' : 'दुर्घटना',
  closure: language === 'en' ? 'Closures' : 'बन्द',
});

const translations = {
  en: {
    title: 'Live road condition monitoring for Nepal.',
    description: 'View active incidents, check route impact, and report road disruptions across major highways.',
    reportIncident: 'Report an incident',
    viewHighways: 'View highway pages',
    activeIncidents: 'Active incidents',
    incidentFeed: 'Incident feed',
    selectedIncident: 'Selected incident',
    expandMap: 'Expand map',
    close: 'Close',
    incidents: 'Incidents',
    updated: 'Updated',
    monsoon: 'Monsoon',
    language: 'Language',
    noDelay: 'No delay',
    delay: 'delay',
    alternative: 'Alternative',
    status: 'Status',
    loadingMap: 'Loading map...',
    staySafeQuote: 'Stay safe on the road',
    emergencyHotline: 'Emergency hotline',
  },
  ne: {
    title: 'नेपालका लागि लाइभ सडक अवस्था निगरानी।',
    description: 'मुख्य राजमार्गहरूमा सक्रिय घटनाहरू हेर्नुहोस्, मार्ग प्रभाव जाँच गर्नुहोस्, र सडक अवरोधहरू रिपोर्ट गर्नुहोस्।',
    reportIncident: 'घटना रिपोर्ट गर्नुहोस्',
    viewHighways: 'राजमार्ग पृष्ठहरू हेर्नुहोस्',
    activeIncidents: 'सक्रिय घटनाहरू',
    incidentFeed: 'घटना फिड',
    selectedIncident: 'चयन गरिएको घटना',
    expandMap: 'नक्सा विस्तार गर्नुहोस्',
    close: 'बन्द गर्नुहोस्',
    incidents: 'घटनाहरू',
    updated: 'अपडेट गरिएको',
    monsoon: 'मनसुन',
    language: 'भाषा',
    noDelay: 'कुनै ढिलाइ छैन',
    delay: 'ढिलाइ',
    alternative: 'वैकल्पिक',
    status: 'स्थिति',
    loadingMap: 'नक्सा लोड हुँदैछ...',
    staySafeQuote: 'सडकमा सुरक्षित रहनुहोस्',
    emergencyHotline: 'अपतकालीन हॉटलाइन',
  },
};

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

interface ClosureMapResponse {
  success: boolean;
  count: number;
  updatedAt: string;
  data: ClosureMapPoint[];
}

export default function HomePage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [mapIncidents, setMapIncidents] = useState<Incident[]>([]);
  const [selectedIncidentId, setSelectedIncidentId] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<IncidentType[]>(filterTypes);
  const [lastUpdated, setLastUpdated] = useState<string>('Loading...');
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const { language } = useLanguage();

  const MapView = dynamic(() => import('../components/MapView'), {
    ssr: false,
    loading: () => (
      <div className="h-[300px] w-full bg-slate-900 flex items-center justify-center text-slate-400 rounded-3xl border border-slate-800">
        {language === 'en' ? 'Loading map...' : 'नक्सा लोड हुँदैछ...'}
      </div>
    ),
  });

  const fetchIncidents = async () => {
    try {
      const response = await fetch('/api/incidents');
      const data = await response.json();
      setIncidents(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('Failed to fetch incidents:', error);
    }
  };

  const fetchMapIncidents = async () => {
    try {
      const response = await fetch('/api/Map_data_api/getRoadClosureMapData');
      const payload = (await response.json()) as ClosureMapResponse;
      const points = Array.isArray(payload.data) ? payload.data : [];

      setMapIncidents(
        points.map((point) => ({
          id: point.id,
          type: point.closureType,
          severity: point.severity,
          highway: point.highway,
          section: point.section,
          lat: point.latitude,
          lng: point.longitude,
          reportedAt: point.reportedAt,
          status: point.status,
          delayMinutes: point.delayMinutes,
          source: point.source,
          description: point.description,
          alternativeRoute: point.alternativeRoute,
        }))
      );
    } catch (error) {
      console.error('Failed to fetch closure map data:', error);
    }
  };

  useEffect(() => {
    fetchIncidents();
    fetchMapIncidents();
    const incidentsInterval = setInterval(fetchIncidents, 2 * 60 * 1000);
    const mapInterval = setInterval(fetchMapIncidents, 2 * 60 * 1000);
    return () => {
      clearInterval(incidentsInterval);
      clearInterval(mapInterval);
    };
  }, []);

  const filteredIncidents = useMemo(
    () => incidents.filter((incident) => activeFilters.includes(incident.type)),
    [incidents, activeFilters]
  );

  const selectedIncident = selectedIncidentId
    ? incidents.find((incident) => incident.id === selectedIncidentId) ?? null
    : null;

  const toggleFilter = (type: IncidentType) => {
    setActiveFilters((current: IncidentType[]) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type]
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-6 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <section className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Nepal Road Watch</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                {translations[language].title}
              </h1>
              <p className="mt-3 max-w-2xl text-gray-600">
                {translations[language].description}
              </p>
            </div>
            <div className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col sm:grid">
              <Link href="/report" className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
                {translations[language].reportIncident}
              </Link>
              <Link href="/highway" className="rounded-2xl border border-gray-300 px-5 py-3 text-sm text-gray-700 transition hover:border-gray-400 hover:bg-gray-50">
                {translations[language].viewHighways}
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                {filterTypes.map((type) => (
                  <FilterPill
                    key={type}
                    label={statusLabel(language)[type]}
                    active={activeFilters.includes(type)}
                    onClick={() => toggleFilter(type)}
                  />
                ))}
              </div>
              <div className="relative">
                <MapView incidents={mapIncidents} onSelectIncident={setSelectedIncidentId} height="300px" />
                <button
                  onClick={() => setMapModalOpen(true)}
                  className="absolute top-4 right-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-gray-200 px-3 py-2 text-xs text-gray-700 hover:bg-white shadow-sm"
                >
                  {translations[language].expandMap}
                </button>
              </div>
            </div>
            <RouteChecker language={language} />
            <div className="grid grid-cols-2 gap-4 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-5 text-sm text-gray-600 sm:grid-cols-4 shadow-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{translations[language].incidents}</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">{filteredIncidents.length}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{translations[language].updated}</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">{lastUpdated}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{translations[language].monsoon}</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">Active</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{translations[language].language}</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">{language === 'en' ? 'EN / नेपाली' : 'नेपाली / EN'}</p>
              </div>
            </div>
          </div>

          <IncidentFeed
            incidents={filteredIncidents}
            selectedIncident={selectedIncident}
            onSelectIncident={setSelectedIncidentId}
            language={language}
          />
        </section>
      </div>

      {mapModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setMapModalOpen(false)}>
          <div className="relative h-[80vh] w-[90vw] max-w-6xl rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setMapModalOpen(false)}
              className="absolute top-4 right-4 z-10 rounded-2xl bg-gray-100 px-3 py-2 text-xs text-gray-700 hover:bg-gray-200"
            >
              {translations[language].close}
            </button>
            <MapView incidents={mapIncidents} onSelectIncident={setSelectedIncidentId} />
          </div>
        </div>
      )}

      <footer className="mt-10 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-6 text-center shadow-sm">
        <p className="text-lg font-semibold text-gray-900">{translations[language].staySafeQuote}</p>
        <p className="mt-2 text-sm uppercase tracking-[0.2em] text-blue-600">Subha Yatra</p>
        <p className="mt-5 text-sm text-gray-600">
          {translations[language].emergencyHotline}: <a href="tel:+977100" className="font-semibold text-gray-900 hover:text-blue-700">+977 100</a>
        </p>
      </footer>
    </main>
  );
}
