import React, { useState } from 'react';
import { Navigation, Search, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { POPULAR_CITIES } from '../../data/hazardsData';
import { resolveApproximateRegion, searchCities } from '../../services/weatherService';

export default function LocationPicker({ onSelectLocation, onCancel, isModal = false }) {
  const [mode, setMode] = useState('choose'); // 'choose' | 'manual'
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [searchedOnce, setSearchedOnce] = useState(false);

  const handleRequestBrowserLocation = () => {
    setGeoError('');
    if (!navigator.geolocation) {
      setGeoError('Your browser does not support location detection. Please select your city manually.');
      setMode('manual');
      return;
    }

    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const region = await resolveApproximateRegion(pos.coords.latitude, pos.coords.longitude);
          onSelectLocation(region);
        } catch {
          setGeoError('Could not resolve your region. Please choose a city manually.');
          setMode('manual');
        } finally {
          setGeoLoading(false);
        }
      },
      () => {
        setGeoLoading(false);
        setGeoError('Location permission was denied or unavailable. You can search for your city and country below.');
        setMode('manual');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    setSearchedOnce(true);
    const list = await searchCities(query);
    setResults(list);
    setSearching(false);
  };

  const pickCity = (c) => {
    onSelectLocation({
      name: c.name,
      country: c.country,
      region: c.region || '',
      approxLat: c.approxLat ?? c.lat,
      approxLng: c.approxLng ?? c.lng,
      source: 'Manual City Selection',
    });
  };

  return (
    <div className="v-location-gate">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <h1>Where would you like to check?</h1>
          <p>
            Choose how CLIMATRUST sets your local weather and environmental view. Your exact location is never
            displayed — we only use your approximate city or region.
          </p>
        </div>
        {isModal && onCancel && (
          <button type="button" className="v-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {geoError && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 14px',
            borderRadius: 12,
            background: '#fffbeb',
            border: '1px solid #fde68a',
            color: '#92400e',
            fontSize: 13.5,
            marginBottom: 18,
          }}
        >
          <AlertCircle size={17} style={{ flexShrink: 0 }} />
          <span>{geoError}</span>
        </div>
      )}

      <div className="v-location-options">
        <button
          type="button"
          className="v-choice-card"
          onClick={handleRequestBrowserLocation}
          disabled={geoLoading}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#0284c7' }}>
            {geoLoading ? <Loader2 size={20} className="spin" /> : <Navigation size={20} />}
            <h3>Allow Browser Location</h3>
          </div>
          <span>
            {geoLoading
              ? 'Finding your approximate region...'
              : 'Automatically center on your approximate region without showing exact coordinates.'}
          </span>
        </button>

        <button
          type="button"
          className="v-choice-card"
          onClick={() => setMode('manual')}
          style={mode === 'manual' ? { borderColor: '#0284c7', background: '#f0f9ff' } : undefined}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#0d9488' }}>
            <Search size={20} />
            <h3>Select Location Manually</h3>
          </div>
          <span>Search for any city and country around the world, or pick a featured city below.</span>
        </button>
      </div>

      {(mode === 'manual' || !isModal) && (
        <div>
          <form className="v-search-box" onSubmit={handleSearch}>
            <input
              type="text"
              className="v-search-input"
              placeholder="Search city or country (e.g., Cairo, London, Tokyo)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="v-btn v-btn--primary" disabled={searching}>
              {searching ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
              <span>Search</span>
            </button>
          </form>

          {searchedOnce && results.length === 0 && !searching && (
            <div style={{ fontSize: 13.5, color: '#64748b', padding: '10px 0' }}>
              No matching cities found for &ldquo;{query}&rdquo;. Try another city name.
            </div>
          )}

          {results.length > 0 && (
            <div className="v-city-results">
              {results.map((c) => (
                <button key={c.id} type="button" className="v-city-item" onClick={() => pickCity(c)}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <MapPin size={16} color="#0284c7" />
                    <span>
                      <strong>{c.name}</strong>
                      {c.region ? `, ${c.region}` : ''} {c.country ? `· ${c.country}` : ''}
                    </span>
                  </span>
                  <span style={{ fontSize: 12.5, color: '#0284c7', fontWeight: 600 }}>Select →</span>
                </button>
              ))}
            </div>
          )}

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: '#51697d' }}>Popular Cities</div>
            <div className="v-popular-chips">
              {POPULAR_CITIES.map((c) => (
                <button key={c.name} type="button" className="v-chip" onClick={() => pickCity(c)}>
                  {c.name}, {c.country}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
