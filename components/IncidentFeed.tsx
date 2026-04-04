"use client";

import type { Incident } from '../lib/incidents';

const translations = {
  en: {
    activeIncidents: 'Active incidents',
    incidentFeed: 'Incident feed',
    selectedIncident: 'Selected incident',
    noDelay: 'No delay',
    delay: 'delay',
    alternative: 'Alternative',
    status: 'Status',
    active: 'active',
  },
  ne: {
    activeIncidents: 'सक्रिय घटनाहरू',
    incidentFeed: 'घटना फिड',
    selectedIncident: 'चयन गरिएको घटना',
    noDelay: 'कुनै ढिलाइ छैन',
    delay: 'ढिलाइ',
    alternative: 'वैकल्पिक',
    status: 'स्थिति',
    active: 'सक्रिय',
  },
};

interface IncidentFeedProps {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (id: string) => void;
  language: 'en' | 'ne';
}

function formatDelay(minutes: number, language: 'en' | 'ne') {
  if (minutes <= 0) return translations[language].noDelay;
  if (minutes < 60) return `+${minutes} min ${translations[language].delay}`;
  return `+${Math.round(minutes / 60)} hr ${translations[language].delay}`;
}

export function IncidentFeed({ incidents, selectedIncident, onSelectIncident, language }: IncidentFeedProps) {
  return (
    <aside className="space-y-6 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600">{translations[language].activeIncidents}</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">{translations[language].incidentFeed}</h2>
        </div>
        <span className="rounded-2xl bg-gray-100 px-3 py-2 text-sm text-gray-700">
          {incidents.length} {translations[language].active}
        </span>
      </div>

      {selectedIncident ? (
        <div className="rounded-3xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-blue-600">{translations[language].selectedIncident}</p>
          <h3 className="mt-3 text-xl font-semibold text-gray-900">{selectedIncident.type.toUpperCase()}</h3>
          <p className="mt-2 text-sm text-gray-600">{selectedIncident.highway} · {selectedIncident.section}</p>
          <div className="mt-3 grid gap-3 text-sm text-gray-600">
            <p>{translations[language].status}: <span className="font-semibold text-gray-900">{selectedIncident.status}</span></p>
            <p>Delay: <span className="font-semibold text-gray-900">{formatDelay(selectedIncident.delayMinutes, language)}</span></p>
            <p>{translations[language].alternative}: <span className="font-semibold text-gray-900">{selectedIncident.alternativeRoute}</span></p>
          </div>
        </div>
      ) : null}

      <div className="space-y-3">
        {incidents.map((incident) => (
          <button
            key={incident.id}
            type="button"
            onClick={() => onSelectIncident(incident.id)}
            className="w-full rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4 text-left transition hover:border-blue-300 hover:bg-blue-50"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{incident.type}</p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">{incident.section}</h3>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs uppercase text-gray-700">
                {incident.status}
              </span>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-gray-600">
              <p>{incident.highway}</p>
              <p>{formatDelay(incident.delayMinutes, language)}</p>
              <p className="truncate text-gray-500">{incident.description}</p>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
