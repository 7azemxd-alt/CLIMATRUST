// Frontend-only Demonstration Authentication Service
// Explicitly labeled as a UI demonstration flow (no backend or real auth server)

const STORAGE_KEY = 'climatrust_demo_admin_session';

export const DEMO_ADMIN_USER = {
  name: 'Dr. Elena Vance',
  role: 'Lead Earth Intelligence Analyst (Demo)',
  email: 'analyst@climatrust.demo',
  clearance: 'Operations Center · Demonstration Mode',
};

export function getStoredAdminSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loginDemoAdmin({ email, password, remember }) {
  if (!email || !password || password.trim().length < 4) {
    return { ok: false, error: 'Please enter an email and a password of at least 4 characters.' };
  }
  const session = {
    ...DEMO_ADMIN_USER,
    email: email.trim(),
    signedInAt: new Date().toISOString(),
    isDemoAuth: true,
  };
  try {
    const store = remember ? localStorage : sessionStorage;
    store.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
  return { ok: true, session };
}

export function logoutDemoAdmin() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
