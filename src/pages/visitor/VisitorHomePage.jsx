import React, { useEffect, useState } from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  Snowflake,
  MapPin,
  Droplets,
  Wind,
  Umbrella,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  RefreshCw,
  Calendar,
} from 'lucide-react';
import VisitorLayout from '../../layouts/VisitorLayout';
import LocationPicker from '../../components/visitor/LocationPicker';
import VisitorLocalMap from '../../components/maps/VisitorLocalMap';
import DataSourceBadge from '../../components/common/DataSourceBadge';
import { fetchVisitorWeather, classifyAqi, buildFriendlySummary, decodeWmoCode } from '../../services/weatherService';

function WeatherGlyph({ icon, size = 54, color = '#ffffff' }) {
  const props = { size, color, strokeWidth: 1.8 };
  switch (icon) {
    case 'sun':
      return <Sun {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'cloud-rain':
      return <CloudRain {...props} />;
    case 'cloud-drizzle':
      return <CloudDrizzle {...props} />;
    case 'cloud-fog':
      return <CloudFog {...props} />;
    case 'cloud-lightning':
      return <CloudLightning {...props} />;
    case 'snowflake':
      return <Snowflake {...props} />;
    default:
      return <CloudSun {...props} />;
  }
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function VisitorHomePage() {
  const [location, setLocation] = useState(null);
  const [changingLocation, setChangingLocation] = useState(false);
  const [unit, setUnit] = useState('C');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadWeather = async (loc) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchVisitorWeather(loc);
      setWeather(data);
    } catch {
      setError('Unable to load local conditions right now. Please try refreshing.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location) {
      loadWeather(location);
    }
  }, [location]);

  const fmtTemp = (c) => (unit === 'F' ? `${Math.round((c * 9) / 5 + 32)}°F` : `${c}°C`);

  const unitSwitcher = (
    <div className="v-unit-toggle" role="group" aria-label="Temperature unit">
      <button type="button" className={unit === 'C' ? 'active' : ''} onClick={() => setUnit('C')}>
        °C
      </button>
      <button type="button" className={unit === 'F' ? 'active' : ''} onClick={() => setUnit('F')}>
        °F
      </button>
    </div>
  );

  if (!location || changingLocation) {
    return (
      <VisitorLayout headerExtra={unitSwitcher}>
        <LocationPicker
          isModal={Boolean(location)}
          onCancel={() => setChangingLocation(false)}
          onSelectLocation={(loc) => {
            setLocation(loc);
            setChangingLocation(false);
          }}
        />
      </VisitorLayout>
    );
  }

  const aqiInfo = weather ? classifyAqi(weather.current.usAqi) : null;
  const localDateTime = new Date().toLocaleString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <VisitorLayout headerExtra={unitSwitcher}>
      {/* Welcome Section */}
      <section className="v-welcome-bar">
        <div>
          <h1 className="v-welcome-title">
            {getGreeting()}, welcome to {location.name}
          </h1>
          <div className="v-welcome-meta">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, color: 'var(--ct-accent)' }}>
              <MapPin size={16} color="var(--ct-accent)" />
              {location.name}
              {location.country ? `, ${location.country}` : ''}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={15} />
              {localDateTime}
            </span>
            {weather && <DataSourceBadge isLive={weather.isLive} label={weather.providerLabel} />}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="v-btn" onClick={() => loadWeather(location)} disabled={loading}>
            <RefreshCw size={15} className={loading ? 'spin' : ''} />
            <span>Refresh</span>
          </button>
          <button type="button" className="v-btn v-btn--primary" onClick={() => setChangingLocation(true)}>
            <MapPin size={15} />
            <span>Change Location</span>
          </button>
        </div>
      </section>

      {loading && !weather && (
        <div className="v-card" style={{ textAlign: 'center', padding: 48 }}>
          <RefreshCw size={28} className="spin" color="var(--ct-accent)" />
          <p style={{ marginTop: 12, color: 'var(--ct-text-muted)' }}>Loading local weather and air quality for {location.name}...</p>
        </div>
      )}

      {error && (
        <div className="v-card" style={{ borderColor: '#fecaca', background: '#fef2f2', color: '#991b1b' }}>
          {error}
        </div>
      )}

      {weather && (
        <>
          {/* Hero Current Weather + Today's Environmental Summary */}
          <section className="v-hero-grid">
            <div className="v-weather-hero">
              <div className="v-weather-main">
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.9, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Current Local Conditions
                  </div>
                  <div className="v-temp-big">{fmtTemp(weather.current.temperatureC)}</div>
                  <div className="v-weather-cond">{weather.current.condition}</div>
                  <div className="v-weather-feels">Feels like {fmtTemp(weather.current.feelsLikeC)}</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <WeatherGlyph icon={weather.current.icon} size={76} />
                </div>
              </div>

              <div className="v-weather-stats-row">
                <div className="v-weather-stat">
                  <span>Humidity</span>
                  <strong>{weather.current.humidity}%</strong>
                </div>
                <div className="v-weather-stat">
                  <span>Wind</span>
                  <strong>{weather.current.windKmh} km/h</strong>
                </div>
                <div className="v-weather-stat">
                  <span>Rain Chance</span>
                  <strong>{weather.current.rainProbability}%</strong>
                </div>
                <div className="v-weather-stat">
                  <span>Air Quality</span>
                  <strong>{weather.current.usAqi != null ? `${weather.current.usAqi} (${aqiInfo.label})` : 'N/A'}</strong>
                </div>
              </div>
            </div>

            <div className="v-summary-card">
              <div>
                <h2>
                  <Sparkles size={19} color="var(--ct-accent)" />
                  <span>Today&apos;s Environmental Summary</span>
                </h2>
                <p className="v-summary-text" style={{ marginTop: 12 }}>
                  {buildFriendlySummary(weather.current, location.name, unit)}
                </p>
              </div>

              <div className="v-advice-list">
                <div className="v-advice-item">
                  <Sun size={16} color="#E5A63B" />
                  <span>
                    UV Index is <strong>{weather.current.uvIndex}</strong>{' '}
                    {weather.current.uvIndex >= 6 ? '— sun protection recommended midday.' : '— low to moderate sun exposure.'}
                  </span>
                </div>
                <div className="v-advice-item">
                  <CheckCircle2 size={16} color="var(--ct-accent)" />
                  <span>Approximate region view active — exact GPS coordinates are kept private.</span>
                </div>
              </div>
            </div>
          </section>

          {/* 6 Simple Environmental Condition Cards */}
          <h2 className="v-section-title">
            <span>Environmental Conditions</span>
          </h2>
          <section className="v-conditions-grid">
            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>Temperature</span>
                <div className="v-cond-icon"><Thermometer size={18} /></div>
              </div>
              <div className="v-cond-value">{fmtTemp(weather.current.temperatureC)}</div>
              <div className="v-cond-desc">Feels like {fmtTemp(weather.current.feelsLikeC)} outdoors right now.</div>
            </div>

            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>Humidity</span>
                <div className="v-cond-icon"><Droplets size={18} /></div>
              </div>
              <div className="v-cond-value">{weather.current.humidity}%</div>
              <div className="v-cond-desc">
                {weather.current.humidity > 75
                  ? 'Air feels noticeably humid today.'
                  : weather.current.humidity < 35
                  ? 'Air is relatively dry; stay hydrated.'
                  : 'Comfortable moisture level in the air.'}
              </div>
            </div>

            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>Air Quality</span>
                <div className="v-cond-icon"><Sparkles size={18} /></div>
              </div>
              <div className="v-cond-value" style={{ color: aqiInfo.color }}>
                {weather.current.usAqi != null ? `${weather.current.usAqi} AQI` : 'N/A'}
              </div>
              <div className="v-cond-desc">
                {aqiInfo.label}
                {weather.current.pm25 != null ? ` · PM2.5: ${weather.current.pm25} µg/m³` : ''}
              </div>
            </div>

            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>Wind</span>
                <div className="v-cond-icon"><Wind size={18} /></div>
              </div>
              <div className="v-cond-value">{weather.current.windKmh} km/h</div>
              <div className="v-cond-desc">
                {weather.current.windKmh > 35 ? 'Breezy to gusty across exposed areas.' : 'Light to gentle regional breeze.'}
              </div>
            </div>

            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>UV Index</span>
                <div className="v-cond-icon"><Sun size={18} /></div>
              </div>
              <div className="v-cond-value">{weather.current.uvIndex}</div>
              <div className="v-cond-desc">
                {weather.current.uvIndex >= 6
                  ? 'High UV — sunglasses and SPF 30+ advised.'
                  : weather.current.uvIndex >= 3
                  ? 'Moderate UV around midday.'
                  : 'Low UV risk right now.'}
              </div>
            </div>

            <div className="v-cond-card">
              <div className="v-cond-head">
                <span>Rain Probability</span>
                <div className="v-cond-icon"><Umbrella size={18} /></div>
              </div>
              <div className="v-cond-value">{weather.current.rainProbability}%</div>
              <div className="v-cond-desc">
                {weather.current.rainProbability >= 50
                  ? 'Good chance of showers — pack a light rain layer.'
                  : 'Mostly dry outlook over the next few hours.'}
              </div>
            </div>
          </section>

          {/* Local Map & Important Local Alerts */}
          <section className="v-map-alerts-grid">
            <div className="v-card">
              <h2 className="v-section-title" style={{ marginBottom: 12 }}>
                <span>Local Regional Map — {location.name}</span>
              </h2>
              <VisitorLocalMap location={location} weather={weather} unit={unit} />
              <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--ct-text-muted)' }}>
                Showing an approximate regional radius around {location.name}. Zoom or click markers for local conditions.
              </div>
            </div>

            <div className="v-card">
              <h2 className="v-section-title" style={{ marginBottom: 12 }}>
                <span>Important Local Alerts</span>
              </h2>
              <div className="v-alert-list">
                {weather.alerts.map((al) => (
                  <div
                    key={al.id}
                    className={`v-alert-item ${
                      al.level === 'warning' ? 'v-alert-item--warning' : al.level === 'advisory' ? 'v-alert-item--advisory' : ''
                    }`}
                  >
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      {al.level === 'normal' ? (
                        <CheckCircle2 size={16} color="var(--ct-accent)" />
                      ) : (
                        <AlertTriangle size={16} color={al.level === 'warning' ? '#E5A63B' : '#168C91'} />
                      )}
                      <span>{al.title}</span>
                    </h4>
                    <p>{al.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Simple 7-Day Friendly Forecast */}
          <section className="v-card">
            <h2 className="v-section-title" style={{ marginBottom: 14 }}>
              <span>7-Day Friendly Outlook</span>
            </h2>
            <div className="v-forecast-strip">
              {weather.daily.map((d) => {
                const decoded = decodeWmoCode(d.weatherCode);
                const dayLabel = d.date.includes('-')
                  ? new Date(d.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
                  : d.date;
                return (
                  <div key={d.date} className="v-forecast-day">
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ct-text)' }}>{dayLabel}</div>
                    <WeatherGlyph icon={decoded.icon} size={28} color="var(--ct-accent)" />
                    <div style={{ fontSize: 12, color: 'var(--ct-text-muted)' }}>{decoded.label}</div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>
                      {fmtTemp(d.maxC)} <span style={{ color: 'var(--ct-text-muted)', fontWeight: 500 }}>/ {fmtTemp(d.minC)}</span>
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ct-teal)' }}>Rain {d.rainProb}%</div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </VisitorLayout>
  );
}
