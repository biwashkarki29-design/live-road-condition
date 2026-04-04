"use client";

import { FormEvent, useState } from 'react';

const translations = {
  en: {
    routeChecker: 'Route checker',
    checkRouteImpact: 'Check route impact',
    origin: 'Origin',
    destination: 'Destination',
    checking: 'Checking...',
    checkRoute: 'Check route',
    originLabel: 'Origin:',
    destinationLabel: 'Destination:',
    status: 'Status:',
    estimatedDelay: 'Estimated Delay:',
    incidents: 'Incidents:',
    minutes: 'minutes',
  },
  ne: {
    routeChecker: 'मार्ग जाँचकर्ता',
    checkRouteImpact: 'मार्ग प्रभाव जाँच गर्नुहोस्',
    origin: 'मूल',
    destination: 'गन्तव्य',
    checking: 'जाँच हुँदैछ...',
    checkRoute: 'मार्ग जाँच गर्नुहोस्',
    originLabel: 'मूल:',
    destinationLabel: 'गन्तव्य:',
    status: 'स्थिति:',
    estimatedDelay: 'अनुमानित ढिलाइ:',
    incidents: 'घटनाहरू:',
    minutes: 'मिनेट',
  },
};

interface RouteCheckResponse {
  success: boolean;
  origin: string;
  destination: string;
  status: string;
  message: string;
  incidents?: any[];
  estimatedDelay?: number;
}

interface RouteCheckerProps {
  language?: 'en' | 'ne';
}

export function RouteChecker({ language = 'en' }: RouteCheckerProps) {
  const [origin, setOrigin] = useState('Kathmandu');
  const [destination, setDestination] = useState('Pokhara');
  const [result, setResult] = useState<RouteCheckResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    const response = await fetch('/api/route-check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ origin, destination }),
    });
    const data = (await response.json()) as RouteCheckResponse;
    setResult(data);
    setIsLoading(false);
  };

  return (
    <section className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600">{translations[language].routeChecker}</p>
          <h2 className="mt-2 text-2xl font-semibold text-gray-900">{translations[language].checkRouteImpact}</h2>
        </div>
      </div>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-gray-700">
            <span>{translations[language].origin}</span>
            <input
              value={origin}
              onChange={(event) => setOrigin(event.target.value)}
              className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500"
            />
          </label>
          <label className="space-y-2 text-sm text-gray-700">
            <span>{translations[language].destination}</span>
            <input
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-500"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? translations[language].checking : translations[language].checkRoute}
        </button>
      </form>
      {result ? (
        <div className="mt-6 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4 text-gray-900">
          <p className="text-sm text-gray-600">{result.message}</p>
          <div className="mt-4 grid gap-2 text-sm text-gray-700">
            <p>
              <span className="font-semibold text-gray-900">{translations[language].originLabel}</span> {result.origin}
            </p>
            <p>
              <span className="font-semibold text-gray-900">{translations[language].destinationLabel}</span> {result.destination}
            </p>
            <p>
              <span className="font-semibold text-gray-900">{translations[language].status}</span> {result.status}
            </p>
            {result.estimatedDelay ? (
              <p>
                <span className="font-semibold text-gray-900">{translations[language].estimatedDelay}</span> +{result.estimatedDelay} {translations[language].minutes}
              </p>
            ) : null}
            {result.incidents && result.incidents.length > 0 ? (
              <div className="mt-4">
                <p className="font-semibold text-gray-900">{translations[language].incidents}</p>
                <ul className="mt-2 space-y-1">
                  {result.incidents.map((incident: any) => (
                    <li key={incident.id} className="text-gray-600">
                      {incident.type} on {incident.highway} ({incident.section})
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
