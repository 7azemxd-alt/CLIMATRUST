import React, { useState } from 'react';
import { Sun, Moon, Clock, SlidersHorizontal } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeSelector({ compact = false, onDarkSurface = false }) {
  const { mode, setMode, resolvedTheme, schedule, setSchedule, localTimezone } = useTheme();
  const [showSchedule, setShowSchedule] = useState(false);

  const options = [
    { id: 'auto', label: 'Auto', icon: Clock },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
  ];

  return (
    <div className={`ct-theme-control ${onDarkSurface ? 'ct-theme-control--glass' : ''}`}>
      <div className="ct-theme-pills" role="group" aria-label="Theme mode">
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`ct-theme-pill ${active ? 'active' : ''}`}
              onClick={() => setMode(opt.id)}
              title={
                opt.id === 'auto'
                  ? `Automatic (${resolvedTheme} right now · ${localTimezone})`
                  : `Switch to ${opt.label} Mode`
              }
            >
              <Icon size={13} />
              {(!compact || active) && <span>{opt.label}</span>}
            </button>
          );
        })}
      </div>

      {!compact && (
        <button
          type="button"
          className="ct-theme-gear"
          onClick={() => setShowSchedule((s) => !s)}
          title="Configure Auto Day/Night hours"
          aria-label="Configure Auto theme schedule"
        >
          <SlidersHorizontal size={13} />
        </button>
      )}

      {showSchedule && (
        <div className="ct-theme-popover">
          <div style={{ fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>
            Auto Schedule ({localTimezone})
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--ct-text-muted)', marginBottom: 10 }}>
            Active mode: <strong>{mode === 'auto' ? `Auto → ${resolvedTheme}` : mode}</strong>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <label style={{ fontSize: 11.5 }}>
              Day starts
              <select
                value={schedule.dayStartHour}
                onChange={(e) => setSchedule({ dayStartHour: Number(e.target.value) })}
                className="ct-input"
                style={{ width: '100%', padding: '5px 7px', marginTop: 3 }}
              >
                {[5, 6, 7, 8].map((h) => (
                  <option key={h} value={h}>{String(h).padStart(2, '0')}:00</option>
                ))}
              </select>
            </label>
            <label style={{ fontSize: 11.5 }}>
              Night starts
              <select
                value={schedule.nightStartHour}
                onChange={(e) => setSchedule({ nightStartHour: Number(e.target.value) })}
                className="ct-input"
                style={{ width: '100%', padding: '5px 7px', marginTop: 3 }}
              >
                {[17, 18, 19, 20, 21].map((h) => (
                  <option key={h} value={h}>{String(h).padStart(2, '0')}:00</option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
