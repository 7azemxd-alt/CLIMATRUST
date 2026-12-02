import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const MODE_STORAGE_KEY = 'climatrust_theme_mode';
const SCHEDULE_STORAGE_KEY = 'climatrust_theme_schedule';

const DEFAULT_SCHEDULE = { dayStartHour: 6, nightStartHour: 18 };

const ThemeContext = createContext(null);

function computeAutoTheme(schedule) {
  const hour = new Date().getHours();
  const start = Number(schedule?.dayStartHour ?? 6);
  const end = Number(schedule?.nightStartHour ?? 18);
  return hour >= start && hour < end ? 'light' : 'dark';
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    try {
      const saved = localStorage.getItem(MODE_STORAGE_KEY);
      if (saved === 'auto' || saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'auto';
  });

  const [schedule, setScheduleState] = useState(() => {
    try {
      const raw = localStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (raw) return { ...DEFAULT_SCHEDULE, ...JSON.parse(raw) };
    } catch {
      // ignore
    }
    return DEFAULT_SCHEDULE;
  });

  const [autoResolved, setAutoResolved] = useState(() => computeAutoTheme(schedule));

  useEffect(() => {
    setAutoResolved(computeAutoTheme(schedule));
    const timer = setInterval(() => {
      setAutoResolved(computeAutoTheme(schedule));
    }, 60000);
    return () => clearInterval(timer);
  }, [schedule]);

  const resolvedTheme = mode === 'auto' ? autoResolved : mode;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.setAttribute('data-theme-mode', mode);
  }, [resolvedTheme, mode]);

  const setMode = (nextMode) => {
    setModeState(nextMode);
    try {
      localStorage.setItem(MODE_STORAGE_KEY, nextMode);
    } catch {
      // ignore
    }
  };

  const setSchedule = (nextSchedule) => {
    const merged = { ...schedule, ...nextSchedule };
    setScheduleState(merged);
    try {
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // ignore
    }
  };

  const localTimezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode,
        resolvedTheme,
        schedule,
        setSchedule,
        localTimezone,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
