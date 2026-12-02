import React, { useEffect, useState } from 'react';
import { Navigation, Search, Map, MapPin, Loader2, AlertCircle } from 'lucide-react';
import { POPULAR_CITIES } from '../../data/hazardsData';
import { resolveApproximateRegion, searchCities } from '../../services/weatherService';
import MapLocationPicker from '../maps/MapLocationPicker';

const QUICK_LOCATIONS = [
  ...POPULAR_CITIES,
  { name: 'Alexandria', country: 'Egypt', region: 'Alexandria Governorate', lat: 31.2, lng: 29.92 },
  { name: 'California (Los Angeles)', country: 'United States', region: 'California', lat: 34.05, lng: -118.24 },
];

export default function LocationPicker({ onSelectLocation, onCancel, isModal = false }) {
  const [method, setMethod] = useState('search'); // 'geo' | 'search' | 'map'
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [searchedOnce, setSearchedOnce] = useState(false);

  // Live autocomplete debounce while typing
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchedOnce(false);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchedOnce(true);
      const list = await searchCities(trimmed);
      setResults(list);
      setSearching(false);
    }, 320);
    return () => clearTimeout(timer);
  }, [query]);

  const handleRequestBrowserLocation = () => {
    setMethod('geo');
    setGeoError('');
    if (!navigator.geolocation) {
      setGeoError('Your browser does not support location detection. Please search or pick on the map.');
      return;
    }

    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const region = await resolveApproximateRegion(pos.coords.latitude, pos.coords.longitude);
          onSelectLocation(region);
        } catch {
          setGeoError('Could not resolve your region. Please search or pick a location on the map.');
        } finally {
          setGeoLoading(false);
        }
      },
      () => {
        setGeoLoading(false);
        setGeoError('Location permission was denied or unavailable. Choose Search or Pick on Map below.');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleManualSubmit = async (e) => {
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
      source: 'Location Search',
    });
  };

  return (
    <div className="v-location-gate">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <h1>Select Your Monitoring Region</h1>
          <p>
            Choose from three privacy-preserving location methods. CLIMATRUST identifies only your approximate
            city or region and never exposes exact GPS coordinates publicly.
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
            background: 'rgba(229, 166, 59, 0.16)',
            border: '1px solid rgba(229, 166, 59, 0.45)',
            color: 'var(--ct-text)',
            fontSize: 13.5,
            marginBottom: 18,
          }}
        >
          <AlertCircle size={17} color="#E5A63B" style={{ flexShrink: 0 }} />
          <span>{geoError}</span>
        </div>
      )}

      {/* Three Selection Options */}
      <div className="v-location-options-3">
        <button
          type="button"
          className={`v-choice-card ${method === 'geo' ? 'active' : ''}`}
          onClick={handleRequestBrowserLocation}
          disabled={geoLoading}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ct-accent)' }}>
            {geoLoading ? <Loader2 size={19} className="spin" /> : <Navigation size={19} />}
            <h3>1. Use My Current Location</h3>
          </div>
          <span>
            {geoLoading
              ? 'Resolving approximate region...'
              : 'Request browser permission to detect your approximate region automatically.'}
          </span>
        </button>

        <button
          type="button"
          className={`v-choice-card ${method === 'search' ? 'active' : ''}`}
          onClick={() => setMethod('search')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ct-teal)' }}>
            <Search size={19} />
            <h3>2. Search for a Location</h3>
          </div>
          <span>Autocomplete global city &amp; region search (e.g., Cairo, Alexandria, Tokyo, California).</span>
        </button>

        <button
          type="button"
          className={`v-choice-card ${method === 'map' ? 'active' : ''}`}
          onClick={() => setMethod('map')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--ct-living)' }}>
            <Map size={19} />
            <h3>3. Select Directly on Map</h3>
          </div>
          <span>Explore an interactive world map, drop a marker anywhere, and confirm the region.</span>
        </button>
      </div>

      {/* Method 2: Autocomplete Worldwide Search */}
      {method === 'search' && (
        <div>
          <form className="v-search-box" onSubmit={handleManualSubmit}>
            <input
              type="text"
              className="v-search-input"
              placeholder="Type a city, state, or country (e.g., Cairo, Alexandria, Tokyo, California)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="v-btn v-btn--primary" disabled={searching}>
              {searching ? <Loader2 size={16} className="spin" /> : <Search size={16} />}
              <span>Search</span>
            </button>
          </form>

          {searchedOnce && results.length === 0 && !searching && (
            <div style={{ fontSize: 13.5, color: 'var(--ct-text-muted)', padding: '8px 0' }}>
              No matching locations found for &ldquo;{query}&rdquo;. Try another city or pick on the map.
            </div>
          )}

          {results.length > 0 && (
            <div className="v-city-results">
              {results.map((c) => (
                <button key={c.id} type="button" className="v-city-item" onClick={() => pickCity(c)}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <MapPin size={16} color="var(--ct-accent)" />
                    <span>
                      <strong>{c.name}</strong>
                      {c.region ? `, ${c.region}` : ''} {c.country ? `· ${c.country}` : ''}
                    </span>
                  </span>
                  <span style={{ fontSize: 12.5, color: 'var(--ct-accent)', fontWeight: 700 }}>Select →</span>
                </button>
              ))}
            </div>
          )}

          <div style={{ marginTop: 18 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ct-text-muted)' }}>Suggested Locations</div>
            <div className="v-popular-chips">
              {QUICK_LOCATIONS.slice(0, 10).map((c) => (
                <button key={`${c.name}-${c.country}`} type="button" className="v-chip" onClick={() => pickCity(c)}>
                  {c.name}, {c.country}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Method 3: Interactive World Map Selector */}
      {method === 'map' && (
        <MapLocationPicker
          onConfirmRegion={(region) => onSelectLocation(region)}
        />
      )}
    </div>
  );
}
