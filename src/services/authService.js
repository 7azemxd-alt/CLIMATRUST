// Frontend-only Role & Institutional Application Service
// Prepared for future Node.js backend authentication & authorization.
// Clearly labeled as a frontend demonstration layer (not production security).

const SESSION_KEY = 'climatrust_demo_session_v2';
const APPS_KEY = 'climatrust_institutional_apps_v1';
const USERS_KEY = 'climatrust_institutional_users_v1';

export const INSTITUTION_TYPES = [
  'Government Agency',
  'Environmental Organization',
  'Research Institution',
  'University',
  'Emergency Management Organization',
  'International Organization',
  'Other',
];

export const APPLICATION_STATUSES = [
  'Pending Review',
  'Under Review',
  'Approved',
  'Rejected',
  'Additional Information Required',
];

export const ROLE_PERMISSIONS = {
  visitor: {
    publicMap: true,
    publicEnvData: true,
    advancedAnalytics: false,
    restrictedDatasets: false,
    submitApplication: true,
    manageApplications: false,
    createNews: false,
    manageOwnArticles: false,
    moderateAllArticles: false,
    visitorAnalytics: false,
    articleAnalytics: false,
    userManagement: false,
  },
  admin: {
    publicMap: true,
    publicEnvData: true,
    advancedAnalytics: true,
    restrictedDatasets: true,
    submitApplication: false,
    manageApplications: true,
    createNews: true,
    manageOwnArticles: true,
    moderateAllArticles: true,
    visitorAnalytics: true,
    articleAnalytics: true,
    userManagement: true,
  },
  publisher: {
    publicMap: true,
    publicEnvData: true,
    advancedAnalytics: false,
    restrictedDatasets: false,
    submitApplication: false,
    manageApplications: false,
    createNews: true,
    manageOwnArticles: true,
    moderateAllArticles: false,
    visitorAnalytics: false,
    articleAnalytics: true,
    userManagement: false,
  },
};

export const INITIAL_INSTITUTIONAL_USERS = [
  {
    id: 'usr-admin-1',
    fullName: 'Dr. Elena Vance',
    email: 'analyst@climatrust.demo',
    role: 'admin',
    institutionName: 'CLIMATRUST Global Earth Observatory',
    institutionType: 'Research Institution',
    website: 'https://climatrust.example.org',
    country: 'Switzerland',
    department: 'Multi-Hazard Operations Center',
    status: 'Active',
    approvedAt: '2026-10-12T09:00:00Z',
  },
  {
    id: 'usr-pub-1',
    fullName: 'Tariq El-Masry',
    email: 'editor@climatrust.demo',
    role: 'publisher',
    institutionName: 'Mediterranean Climate Science Desk',
    institutionType: 'Environmental Organization',
    website: 'https://medclimate.example.org',
    country: 'Egypt',
    department: 'Senior Environmental Correspondent',
    status: 'Active',
    approvedAt: '2026-11-01T11:30:00Z',
  },
  {
    id: 'usr-pub-2',
    fullName: 'Dr. Kenji Takahashi',
    email: 'k.takahashi@kyoto-earth.example.jp',
    role: 'publisher',
    institutionName: 'Kyoto Atmospheric & Seismic Institute',
    institutionType: 'University',
    website: 'https://kyoto-earth.example.jp',
    country: 'Japan',
    department: 'Earth Observation Outreach',
    status: 'Active',
    approvedAt: '2026-11-18T08:15:00Z',
  },
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'APP-2026-1041',
    requestedRole: 'admin',
    fullName: 'Dr. Nadia Mansour',
    email: 'n.mansour@ema-egypt.example.gov',
    institutionName: 'National Meteorological & Hazard Authority',
    institutionType: 'Government Agency',
    website: 'https://ema.example.gov.eg',
    country: 'Egypt',
    department: 'Early Warning Systems Division',
    reason: 'Coordinate flood and coastal storm telemetry across Eastern Mediterranean stations.',
    status: 'Pending Review',
    reviewNote: 'Queued for institutional domain verification.',
    submittedAt: '2026-12-01T14:20:00Z',
  },
  {
    id: 'APP-2026-1039',
    requestedRole: 'publisher',
    fullName: 'Clara Lindqvist',
    email: 'clara@nordic-cryo.example.org',
    institutionName: 'Nordic Cryosphere Research Network',
    institutionType: 'Research Institution',
    website: 'https://nordic-cryo.example.org',
    country: 'Norway',
    department: 'Science Communications Lead',
    reason: 'Publish peer-reviewed Arctic sea-ice and hydrological updates on the CLIMATRUST News Desk.',
    status: 'Under Review',
    reviewNote: 'Editorial board verifying institutional publication credentials.',
    submittedAt: '2026-11-29T10:05:00Z',
  },
  {
    id: 'APP-2026-1035',
    requestedRole: 'admin',
    fullName: 'Marcus Weber',
    email: 'm.weber@alpine-geo.example.de',
    institutionName: 'Bavarian Alpine Hydrology Lab',
    institutionType: 'University',
    website: 'https://alpine-geo.example.de',
    country: 'Germany',
    department: 'Watershed Risk Modeling',
    reason: 'Requires access to flood extent metadata and Copernicus river basin datasets.',
    status: 'Additional Information Required',
    reviewNote: 'Please provide department head confirmation or official university directory link.',
    submittedAt: '2026-11-26T16:40:00Z',
  },
  {
    id: 'APP-2026-1028',
    requestedRole: 'publisher',
    fullName: 'Alex Mercer',
    email: 'alex.mercer@gmail.com',
    institutionName: 'Independent Blog',
    institutionType: 'Other',
    website: 'https://example-blog.invalid',
    country: 'United States',
    department: 'Blogger',
    reason: 'Want to post weather commentary.',
    status: 'Rejected',
    reviewNote: 'Institutional publishing privileges require affiliation with a verified research, government, university, or accredited environmental organization.',
    submittedAt: '2026-11-22T19:10:00Z',
  },
  {
    id: 'APP-2026-1021',
    requestedRole: 'publisher',
    fullName: 'Tariq El-Masry',
    email: 'editor@climatrust.demo',
    institutionName: 'Mediterranean Climate Science Desk',
    institutionType: 'Environmental Organization',
    website: 'https://medclimate.example.org',
    country: 'Egypt',
    department: 'Senior Environmental Correspondent',
    reason: 'Publish verified Mediterranean climate, flood, and extreme weather reporting on the CLIMATRUST News Desk.',
    status: 'Approved',
    reviewNote: 'Institutional credentials verified. Approved for News Publisher access.',
    submittedAt: '2026-11-01T11:30:00Z',
  },
];

export function loadApplications() {
  try {
    const raw = localStorage.getItem(APPS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_APPLICATIONS;
  } catch {
    return INITIAL_APPLICATIONS;
  }
}

export function saveApplications(apps) {
  try {
    localStorage.setItem(APPS_KEY, JSON.stringify(apps));
  } catch {
    // ignore
  }
}

export function loadInstitutionalUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_INSTITUTIONAL_USERS;
  } catch {
    return INITIAL_INSTITUTIONAL_USERS;
  }
}

export function saveInstitutionalUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore
  }
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function loginDemoAccount({ username, email, password, remember }, usersList) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanName = (username || '').trim();
  if (!cleanName || !cleanEmail || !password || password.trim().length < 4) {
    return { ok: false, error: 'Please enter your username/full name, approved email, and a password of at least 4 characters.' };
  }

  const matched = usersList.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!matched) {
    return {
      ok: false,
      error:
        'No approved institutional account found for this email. Submit an application or use a demo approved account.',
    };
  }
  if (matched.status !== 'Active') {
    return { ok: false, error: `Account status is "${matched.status}". Contact an administrator.` };
  }

  const session = {
    id: matched.id,
    name: cleanName || matched.fullName,
    email: matched.email,
    role: matched.role, // 'admin' | 'publisher'
    institutionName: matched.institutionName,
    institutionType: matched.institutionType || '',
    website: matched.website || '',
    country: matched.country || '',
    department: matched.department,
    status: matched.status,
    approvedAt: matched.approvedAt || '',
    avatar: matched.avatar || '',
    signedInAt: new Date().toISOString(),
    isDemoAuth: true,
  };

  try {
    const store = remember ? localStorage : sessionStorage;
    store.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }

  return { ok: true, session };
}

export function logoutDemoSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}
