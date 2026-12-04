import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Check, MapPin, Loader2 } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { resolveApproximateRegion } from '../../services/weatherService';

function createPinIcon() {
  return L.divIcon({
    className: 'ct-map-picker-pin',
    html: `<div style="width:20px;height:20px;border-radius:50%;background:#43A66C;border:3px solid #ffffff;box-shadow:0 3px 12px rgba(7,21,18,0.45);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
}

function ClickHandler({ onPickCoords }) {
  useMapEvents({
    click(e) {
      onPickCoords(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function MapLocationPicker({ onConfirmRegion }) {
  const { resolvedTheme } = useTheme();
  const [markerPos, setMarkerPos] = useState([30.04, 31.24]);
  const [resolving, setResolving] = useState(false);
  const [candidate, setCandidate] = useState({
    name: 'Cairo Region',
    country: 'Egypt',
    region: 'Cairo Governorate',
    approxLat: 30.0,
    approxLng: 31.2,
    source: 'Interactive Map Selection',
  });

  const handlePickCoords = async (lat, lng) => {
    setMarkerPos([lat, lng]);
    setResolving(true);
    const region = await resolveApproximateRegion(lat, lng);
    setCandidate({
      ...region,
      source: 'Interactive Map Selection',
    });
    setResolving(false);
  };

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ fontSize: 13.5, color: 'var(--ct-text-muted)' }}>
        Click anywhere on the world map or drag the marker to choose an approximate region. Zoom in or pan freely.
      </div>

      <div style={{ height: 340, width: '100%', borderRadius: 14, overflow: 'hidden', border: '1px solid var(--ct-border)' }}>
        <MapContainer center={markerPos} zoom={4} minZoom={3} maxBounds={[[-16, -22], [41, 64]]} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
            className={resolvedTheme === 'dark' ? 'ct-dark-osm-tiles' : ''}
          />
          <ClickHandler onPickCoords={handlePickCoords} />
          <Circle
            center={markerPos}
            radius={35000}
            pathOptions={{
              color: '#43A66C',
              fillColor: '#43A66C',
              fillOpacity: 0.16,
              weight: 1.5,
            }}
          />
          <Marker
            position={markerPos}
            draggable={true}
            icon={createPinIcon()}
            eventHandlers={{
              dragend: (e) => {
                const pos = e.target.getLatLng();
                handlePickCoords(pos.lat, pos.lng);
              },
            }}
          />
        </MapContainer>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          padding: '14px 16px',
          borderRadius: 14,
          background: 'var(--ct-surface-soft)',
          border: '1px solid var(--ct-border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {resolving ? <Loader2 size={18} className="spin" color="var(--ct-accent)" /> : <MapPin size={18} color="var(--ct-accent)" />}
          <div>
            <div style={{ fontSize: 12, color: 'var(--ct-text-muted)', fontWeight: 600 }}>
              Identified Approximate Region
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>
              {resolving
                ? 'Identifying geographical area...'
                : `${candidate.name}${candidate.region ? `, ${candidate.region}` : ''}${candidate.country ? ` · ${candidate.country}` : ''}`}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="v-btn v-btn--primary"
          disabled={resolving}
          onClick={() => onConfirmRegion(candidate)}
        >
          <Check size={16} />
          <span>Confirm Selected Region</span>
        </button>
      </div>
    </div>
  );
}
