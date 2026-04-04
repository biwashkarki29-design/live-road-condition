import Link from 'next/link';
import { incidents } from '../../../lib/incidents';

interface IncidentParams {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return incidents.map((incident) => ({ id: incident.id }));
}

export default function IncidentPage({ params }: IncidentParams) {
  const incident = incidents.find((item) => item.id === params.id);

  if (!incident) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
          <h1 className="text-3xl font-semibold">Incident not found</h1>
          <p className="mt-4 text-slate-400">The incident ID does not match any known report.</p>
          <Link href="/" className="mt-8 inline-flex rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Return home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Incident details</p>
              <h1 className="mt-3 text-4xl font-semibold text-white">{incident.type.toUpperCase()}</h1>
              <p className="mt-4 text-slate-300">{incident.section} on {incident.highway}</p>
            </div>
            <Link href="/" className="inline-flex rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm text-slate-100 transition hover:border-slate-500">
              Back to map
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Reported</p>
              <p className="mt-2 text-xl font-semibold text-white">{new Date(incident.reportedAt).toLocaleString()}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Status</p>
              <p className="mt-2 text-xl font-semibold text-white">{incident.status}</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
              <p className="text-sm text-slate-400">Estimated delay</p>
              <p className="mt-2 text-xl font-semibold text-white">+{incident.delayMinutes} min</p>
            </div>
          </div>
          <div className="mt-8 space-y-4 text-slate-300">
            <p>{incident.description}</p>
            <p>
              <span className="font-semibold text-white">Coordinates:</span> {incident.lat.toFixed(4)}, {incident.lng.toFixed(4)}
            </p>
            <p>
              <span className="font-semibold text-white">Alternative route:</span> {incident.alternativeRoute}
            </p>
            <p>
              <span className="font-semibold text-white">Source:</span> {incident.source}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
