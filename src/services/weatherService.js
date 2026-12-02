import axios from 'axios';
import { POPULAR_CITIES } from '../data/hazardsData';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
const AQI_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEO_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

const WMO_LABELS = {
  0: { label: 'Clear Sky', icon: 'sun' },
  1: { label: 'Mainly Clear', icon: 'sun' },
  2: { label: 'Partly Cloudy', icon: 'cloud-sun' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Foggy', icon: 'cloud-fog' },
  48: { label: 'Depositing Rime Fog', icon: 'cloud-fog' },
  51: { label: 'Light Drizzle', icon: 'cloud-drizzle' },
  53: { label: 'Moderate Drizzle', icon: 'cloud-drizzle' },
  55: { label: 'Dense Drizzle', icon: 'cloud-drizzle' },
  61: { label: 'Light Rain', icon: 'cloud-rain' },
  63: { label: 'Moderate Rain', icon: 'cloud-rain' },
  65: { label: 'Heavy Rain', icon: 'cloud-rain' },
  71: { label: 'Light Snow', icon: 'snowflake' },
  73: { label: 'Moderate Snow', icon: 'snowflake' },
  75: { label: 'Heavy Snow', icon: 'snowflake' },
  80: { label: 'Rain Showers', icon: 'cloud-rain' },
  81: { label: 'Moderate Showers', icon: 'cloud-rain' },
  82: { label: 'Heavy Showers', icon: 'cloud-rain' },
  95: { label: 'Thunderstorm', icon: 'cloud-lightning' },
  96: { label: 'Thunderstorm with Hail', icon: 'cloud-lightning' },
};

export function decodeWmoCode(code) {
  return WMO_LABELS[code] || { label: 'Partly Cloudy', icon: 'cloud-sun' };
}

export function classifyAqi(usAqi) {
  if (usAqi == null) return { label: 'Unavailable', color: '#64748b', advice: 'Air quality telemetry is currently unavailable for this area.' };
  if (usAqi <= 50) return { label: 'Good', color: '#10b981', advice: 'Air quality is clean and ideal for outdoor activities.' };
  if (usAqi <= 100) return { label: 'Moderate', color: '#f59e0b', advice: 'Acceptable air quality; sensitive individuals should pace prolonged exertion.' };
  if (usAqi <= 150) return { label: 'Sensitive Groups', color: '#f97316', advice: 'Consider reducing prolonged outdoor exertion if you have respiratory sensitivity.' };
  return { label: 'Unhealthy', color: '#ef4444', advice: 'Limit strenuous outdoor activity and check local air advisories.' };
}

function nearestKnownCity(lat, lng) {
  let best = POPULAR_CITIES[0];
  let bestDist = Infinity;
  for (const c of POPULAR_CITIES) {
    const d = Math.hypot(c.lat - lat, c.lng - lng);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

/**
 * Resolves approximate city/region name from browser coordinates without exposing
 * exact coordinates in the returned display object.
 */
export async function resolveApproximateRegion(lat, lng) {
  // Coarse rounding to ~10km grid before sending to public reverse geocoder
  const approxLat = Math.round(lat * 10) / 10;
  const approxLng = Math.round(lng * 10) / 10;

  try {
    const { data } = await axios.get(REVERSE_GEO_URL, {
      params: { latitude: approxLat, longitude: approxLng, localityLanguage: 'en' },
      timeout: 5000,
    });
    const city = data.city || data.locality || data.principalSubdivision || 'Your Approximate Region';
    const country = data.countryName || '';
    return {
      name: city,
      country,
      region: data.principalSubdivision || '',
      approxLat,
      approxLng,
      source: 'Browser Geolocation (Approximate Region)',
    };
  } catch {
    const fallback = nearestKnownCity(approxLat, approxLng);
    return {
      name: `${fallback.name} Area`,
      country: fallback.country,
      region: fallback.region,
      approxLat,
      approxLng,
      source: 'Approximate Regional Match',
    };
  }
}

export async function searchCities(query) {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    const { data } = await axios.get(GEOCODING_URL, {
      params: { name: trimmed, count: 8, language: 'en', format: 'json' },
      timeout: 6000,
    });
    if (data?.results?.length) {
      return data.results.map((r) => ({
        id: `${r.id}`,
        name: r.name,
        country: r.country || r.country_code || '',
        region: r.admin1 || '',
        approxLat: Math.round(r.latitude * 100) / 100,
        approxLng: Math.round(r.longitude * 100) / 100,
        timezone: r.timezone || 'auto',
      }));
    }
    return [];
  } catch {
    const q = trimmed.toLowerCase();
    return POPULAR_CITIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    ).map((c, idx) => ({
      id: `local-${idx}`,
      name: c.name,
      country: c.country,
      region: c.region,
      approxLat: c.lat,
      approxLng: c.lng,
      timezone: 'auto',
    }));
  }
}

function buildFallbackWeather(locationName) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return {
    isLive: false,
    providerLabel: 'Sample Weather Data (API Offline Fallback)',
    timezone: 'UTC',
    current: {
      temperatureC: 21,
      feelsLikeC: 20,
      humidity: 58,
      windKmh: 16,
      rainProbability: 20,
      uvIndex: 4.2,
      weatherCode: 2,
      condition: 'Partly Cloudy',
      icon: 'cloud-sun',
      usAqi: 34,
      pm25: 8.4,
    },
    daily: days.map((d, i) => ({
      date: d,
      maxC: 22 + (i % 3) - 1,
      minC: 13 + (i % 2),
      rainProb: 15 + ((i * 12) % 45),
      weatherCode: i % 3 === 0 ? 1 : i % 3 === 1 ? 2 : 61,
    })),
    alerts: [
      {
        id: 'sample-alert-1',
        level: 'advisory',
        title: `Mild Regional Breeze Advisory — ${locationName}`,
        description: 'Sample advisory shown because live meteorological endpoint could not be reached. Expect comfortable daytime conditions.',
      },
    ],
  };
}

export async function fetchVisitorWeather(location) {
  const lat = location.approxLat ?? location.lat;
  const lng = location.approxLng ?? location.lng;

  try {
    const [weatherRes, aqiRes] = await Promise.all([
      axios.get(WEATHER_URL, {
        params: {
          latitude: lat,
          longitude: lng,
          current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
          hourly: 'precipitation_probability,uv_index',
          daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max',
          timezone: 'auto',
          forecast_days: 7,
        },
        timeout: 8000,
      }),
      axios
        .get(AQI_URL, {
          params: {
            latitude: lat,
            longitude: lng,
            current: 'us_aqi,pm2_5,pm10',
            timezone: 'auto',
          },
          timeout: 6000,
        })
        .catch(() => ({ data: null })),
    ]);

    const w = weatherRes.data;
    const cur = w.current || {};
    const decoded = decodeWmoCode(cur.weather_code);
    const currentHourRain = w.hourly?.precipitation_probability?.[0] ?? w.daily?.precipitation_probability_max?.[0] ?? 10;
    const currentUv = w.hourly?.uv_index?.[12] ?? w.daily?.uv_index_max?.[0] ?? 3.0;
    const aqiCur = aqiRes?.data?.current || {};

    const tempC = Math.round(cur.temperature_2m ?? 20);
    const windKmh = Math.round(cur.wind_speed_10m ?? 12);
    const rainProb = Math.round(currentHourRain);

    const alerts = [];
    if (windKmh >= 45) {
      alerts.push({
        id: 'wind-watch',
        level: 'warning',
        title: 'Strong Wind Advisory',
        description: `Sustained regional winds near ${windKmh} km/h. Secure loose outdoor items and take care while driving.`,
      });
    }
    if (tempC >= 35) {
      alerts.push({
        id: 'heat-watch',
        level: 'warning',
        title: 'High Daytime Heat Advisory',
        description: 'Temperatures are elevated. Stay hydrated, seek shade during midday hours, and check on vulnerable neighbors.',
      });
    } else if (tempC <= 1) {
      alerts.push({
        id: 'frost-watch',
        level: 'advisory',
        title: 'Cold & Frost Advisory',
        description: 'Near-freezing temperatures expected. Watch for slick surfaces early in the morning.',
      });
    }
    if (rainProb >= 65) {
      alerts.push({
        id: 'rain-watch',
        level: 'advisory',
        title: 'High Rain Probability Today',
        description: `Up to ${rainProb}% chance of rain across the region. Carry rain gear and allow extra travel time.`,
      });
    }
    if ((aqiCur.us_aqi ?? 0) > 100) {
      alerts.push({
        id: 'aqi-watch',
        level: 'warning',
        title: 'Elevated Air Quality Notice',
        description: `Air quality index is ${aqiCur.us_aqi}. Sensitive groups should limit prolonged outdoor exertion.`,
      });
    }
    if (alerts.length === 0) {
      alerts.push({
        id: 'calm-status',
        level: 'normal',
        title: 'No Severe Weather Warnings Active',
        description: 'Local weather and environmental conditions are currently calm and within normal seasonal ranges.',
      });
    }

    const daily = (w.daily?.time || []).map((t, idx) => ({
      date: t,
      maxC: Math.round(w.daily.temperature_2m_max?.[idx] ?? 20),
      minC: Math.round(w.daily.temperature_2m_min?.[idx] ?? 12),
      rainProb: Math.round(w.daily.precipitation_probability_max?.[idx] ?? 0),
      weatherCode: w.daily.weather_code?.[idx] ?? 2,
    }));

    return {
      isLive: true,
      providerLabel: 'Live Public API · Open-Meteo & CAMS',
      timezone: w.timezone || 'UTC',
      current: {
        temperatureC: tempC,
        feelsLikeC: Math.round(cur.apparent_temperature ?? tempC),
        humidity: Math.round(cur.relative_humidity_2m ?? 50),
        windKmh,
        rainProbability: rainProb,
        uvIndex: Number(currentUv.toFixed(1)),
        weatherCode: cur.weather_code ?? 2,
        condition: decoded.label,
        icon: decoded.icon,
        usAqi: aqiCur.us_aqi != null ? Math.round(aqiCur.us_aqi) : null,
        pm25: aqiCur.pm2_5 != null ? Number(aqiCur.pm2_5.toFixed(1)) : null,
      },
      daily,
      alerts,
    };
  } catch {
    return buildFallbackWeather(location.name);
  }
}

export function buildFriendlySummary(current, locationName, unit) {
  const fmtTemp = (c) => (unit === 'F' ? `${Math.round((c * 9) / 5 + 32)}°F` : `${c}°C`);
  const aqiInfo = classifyAqi(current.usAqi);
  const parts = [];

  parts.push(
    `Right now in ${locationName}, skies are ${current.condition.toLowerCase()} with a temperature of ${fmtTemp(current.temperatureC)} (feels like ${fmtTemp(current.feelsLikeC)}).`
  );

  if (current.rainProbability >= 50) {
    parts.push(`Rain is fairly likely (${current.rainProbability}% chance), so keeping an umbrella handy is a good idea.`);
  } else {
    parts.push(`Rain chances remain low (${current.rainProbability}%), with ${current.humidity}% humidity and winds around ${current.windKmh} km/h.`);
  }

  if (current.usAqi != null) {
    parts.push(`Air quality is ${aqiInfo.label} (US AQI ${current.usAqi}). ${aqiInfo.advice}`);
  }

  return parts.join(' ');
}
