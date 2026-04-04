"use client";

import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet';
import type { Incident } from '../lib/incidents';
import type { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';

const typeColors: Record<Incident['type'], string> = {
  landslide: '#dc2626',
  construction: '#f59e0b',
  accident: '#3b82f6',
  closure: '#6b7280',
};

const center: LatLngExpression = [27.7, 85.3];

const nepalBounds: [[number, number], [number, number]] = [
  [26.4, 80.1], // Southwest corner
  [30.4, 88.2], // Northeast corner
];

interface MapViewProps {
  incidents: Incident[];
  onSelectIncident: (id: string) => void;
  height?: string;
}

export default function MapView({ incidents, onSelectIncident, height = '520px' }: MapViewProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 text-slate-100">
      <MapContainer center={center} zoom={7} minZoom={6} maxZoom={12} scrollWheelZoom maxBounds={nepalBounds} maxBoundsViscosity={1.0} className={`w-full bg-slate-900`} style={{ height }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {incidents.map((incident) => (
          <CircleMarker
            key={incident.id}
            center={[incident.lat, incident.lng]}
            pathOptions={{ color: typeColors[incident.type], fillColor: typeColors[incident.type], fillOpacity: 0.8, weight: 2 }}
            radius={12}
            eventHandlers={{ click: () => onSelectIncident(incident.id) }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
