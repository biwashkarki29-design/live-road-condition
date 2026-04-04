"use client";

import { FormEvent, useState } from 'react';

const incidentTypes = ['landslide', 'construction', 'accident', 'flood', 'other'] as const;

export default function ReportPage() {
  const [type, setType] = useState<typeof incidentTypes[number]>('landslide');
  const [location, setLocation] = useState('Mugling–Narayanghat');
  const [description, setDescription] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('Submitting report...');

    const response = await fetch('/api/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, location, description, phone }),
    });

    if (response.ok) {
      setStatus('Report submitted successfully. It will appear after moderation.');
      setDescription('');
      setPhone('');
    } else {
      setStatus('There was an error submitting your report. Please try again.');
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <section className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-lg shadow-slate-950/20">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Report an incident</p>
            <h1 className="text-3xl font-semibold text-white">Crowdsourced incident submission</h1>
            <p className="text-slate-400">Help keep travelers safe by reporting current road disruptions and hazards.</p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <label className="block text-sm text-slate-300">
              Type
              <select
                value={type}
                onChange={(event) => setType(event.target.value as typeof incidentTypes[number])}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-400"
              >
                {incidentTypes.map((item) => (
                  <option key={item} value={item} className="bg-slate-950 text-slate-100">{item}</option>
                ))}
              </select>
            </label>

            <label className="block text-sm text-slate-300">
              Location
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}                placeholder="e.g., Km 117 on Prithvi Highway, Mugling"                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-400"
              />
            </label>

            <label className="block text-sm text-slate-300">
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={5}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-400"
              />
            </label>

            <label className="block text-sm text-slate-300">
              Phone number (optional)
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-amber-400"
              />
            </label>

            <button className="inline-flex w-full items-center justify-center rounded-2xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300">
              Submit report
            </button>
          </form>

          {status ? <p className="mt-4 text-sm text-slate-300">{status}</p> : null}
        </section>
      </div>
    </main>
  );
}
