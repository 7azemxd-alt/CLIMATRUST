import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { AuthProvider } from './hooks/useAuth';
import { NewsStoreProvider } from './hooks/useNewsStore';
import ProtectedAdminRoute from './components/common/ProtectedAdminRoute';

import LandingPage from './pages/LandingPage';
import VisitorHomePage from './pages/visitor/VisitorHomePage';
import {
  PublicLiveMapPage,
  PublicHazardsPage,
  PublicRegionalInsightsPage,
  AboutClimatrustPage,
} from './pages/public/PublicPages';
import NewsHomePage from './pages/news/NewsHomePage';
import NewsArticlePage from './pages/news/NewsArticlePage';
import InstitutionalApplyPage from './pages/auth/InstitutionalApplyPage';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import GlobalMapPage from './pages/admin/GlobalMapPage';
import HazardMonitoringPage from './pages/admin/HazardMonitoringPage';
import FloodsPage from './pages/admin/FloodsPage';
import WildfiresPage from './pages/admin/WildfiresPage';
import EarthquakesPage from './pages/admin/EarthquakesPage';
import ExtremeWeatherPage from './pages/admin/ExtremeWeatherPage';
import HeatwavesPage from './pages/admin/HeatwavesPage';
import StormsPage from './pages/admin/StormsPage';
import AiIntelligencePage from './pages/admin/AiIntelligencePage';
import DatasetsPage from './pages/admin/DatasetsPage';
import DatasetDetailPage from './pages/admin/DatasetDetailPage';
import UserManagementPage from './pages/admin/UserManagementPage';
import NewsOversightPage from './pages/admin/NewsOversightPage';
import VisitorAnalyticsPage from './pages/admin/VisitorAnalyticsPage';
import {
  RiskAssessmentPage,
  EarlyWarningPage,
  EnvironmentalAnalyticsPage,
  HistoricalDataPage,
} from './pages/admin/OperationsPages';
import {
  DataSourcesPage,
  ReportsPage,
  SettingsPage,
} from './pages/admin/SystemPages';

import PublisherOverviewPage from './pages/publisher/PublisherOverviewPage';
import PublisherArticlesPage from './pages/publisher/PublisherArticlesPage';
import PublisherEditorPage from './pages/publisher/PublisherEditorPage';
import PublisherProfilePage from './pages/publisher/PublisherProfilePage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NewsStoreProvider>
          <BrowserRouter>
            <Routes>
              {/* Entry Screen */}
              <Route path="/" element={<LandingPage />} />

              {/* Public & Visitor Routes (Arab World Scope) */}
              <Route path="/visitor" element={<VisitorHomePage />} />
              <Route path="/map" element={<PublicLiveMapPage />} />
              <Route path="/hazards" element={<PublicHazardsPage />} />
              <Route path="/insights" element={<PublicRegionalInsightsPage />} />
              <Route path="/about" element={<AboutClimatrustPage />} />

              {/* Public Environmental News Desk */}
              <Route path="/news" element={<NewsHomePage mode="home" />} />
              <Route path="/news/latest" element={<NewsHomePage mode="latest" />} />
              <Route path="/news/category/:slug" element={<NewsHomePage mode="category" />} />
              <Route path="/news/weekly-reports" element={<NewsHomePage mode="weekly" />} />
              <Route path="/news/search" element={<NewsHomePage mode="search" />} />
              <Route path="/news/article/:id" element={<NewsArticlePage />} />

              {/* Institutional Access Application & Role Sign In */}
              <Route path="/apply" element={<InstitutionalApplyPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Dedicated News Publisher Portal (Strictly Isolated from Admin Routes) */}
              <Route path="/publisher" element={<Navigate to="/publisher/news-desk" replace />} />
              <Route path="/publisher/news-desk" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherOverviewPage /></ProtectedAdminRoute>} />
              <Route path="/publisher/my-articles" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherArticlesPage initialFilter="All" /></ProtectedAdminRoute>} />
              <Route path="/publisher/drafts" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherArticlesPage initialFilter="Draft" /></ProtectedAdminRoute>} />
              <Route path="/publisher/published" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherArticlesPage initialFilter="Published" /></ProtectedAdminRoute>} />
              <Route path="/publisher/profile" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherProfilePage /></ProtectedAdminRoute>} />
              <Route path="/publisher/create" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherEditorPage /></ProtectedAdminRoute>} />
              <Route path="/publisher/edit/:id" element={<ProtectedAdminRoute allowedRoles={['publisher']}><PublisherEditorPage /></ProtectedAdminRoute>} />

              {/* Legacy /news-desk alias redirects to canonical /publisher/news-desk */}
              <Route path="/news-desk/*" element={<Navigate to="/publisher/news-desk" replace />} />

              {/* Protected Institutional Administrator Routes */}
              <Route path="/admin" element={<ProtectedAdminRoute allowedRoles={['admin']}><AdminOverviewPage /></ProtectedAdminRoute>} />
              <Route path="/admin/map" element={<ProtectedAdminRoute allowedRoles={['admin']}><GlobalMapPage /></ProtectedAdminRoute>} />
              <Route path="/admin/hazards" element={<ProtectedAdminRoute allowedRoles={['admin']}><HazardMonitoringPage /></ProtectedAdminRoute>} />
              <Route path="/admin/floods" element={<ProtectedAdminRoute allowedRoles={['admin']}><FloodsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/wildfires" element={<ProtectedAdminRoute allowedRoles={['admin']}><WildfiresPage /></ProtectedAdminRoute>} />
              <Route path="/admin/earthquakes" element={<ProtectedAdminRoute allowedRoles={['admin']}><EarthquakesPage /></ProtectedAdminRoute>} />
              <Route path="/admin/extreme-weather" element={<ProtectedAdminRoute allowedRoles={['admin']}><ExtremeWeatherPage /></ProtectedAdminRoute>} />
              <Route path="/admin/heatwaves" element={<ProtectedAdminRoute allowedRoles={['admin']}><HeatwavesPage /></ProtectedAdminRoute>} />
              <Route path="/admin/storms" element={<ProtectedAdminRoute allowedRoles={['admin']}><StormsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/ai" element={<ProtectedAdminRoute allowedRoles={['admin']}><AiIntelligencePage /></ProtectedAdminRoute>} />
              <Route path="/admin/risk-assessment" element={<ProtectedAdminRoute allowedRoles={['admin']}><RiskAssessmentPage /></ProtectedAdminRoute>} />
              <Route path="/admin/early-warning" element={<ProtectedAdminRoute allowedRoles={['admin']}><EarlyWarningPage /></ProtectedAdminRoute>} />
              <Route path="/admin/analytics" element={<ProtectedAdminRoute allowedRoles={['admin']}><EnvironmentalAnalyticsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/historical" element={<ProtectedAdminRoute allowedRoles={['admin']}><HistoricalDataPage /></ProtectedAdminRoute>} />
              <Route path="/admin/users" element={<ProtectedAdminRoute allowedRoles={['admin']}><UserManagementPage /></ProtectedAdminRoute>} />
              <Route path="/admin/news-oversight" element={<ProtectedAdminRoute allowedRoles={['admin']}><NewsOversightPage /></ProtectedAdminRoute>} />
              <Route path="/admin/visitor-analytics" element={<ProtectedAdminRoute allowedRoles={['admin']}><VisitorAnalyticsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/datasets" element={<ProtectedAdminRoute allowedRoles={['admin']}><DatasetsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/datasets/:id" element={<ProtectedAdminRoute allowedRoles={['admin']}><DatasetDetailPage /></ProtectedAdminRoute>} />
              <Route path="/admin/data-sources" element={<ProtectedAdminRoute allowedRoles={['admin']}><DataSourcesPage /></ProtectedAdminRoute>} />
              <Route path="/admin/reports" element={<ProtectedAdminRoute allowedRoles={['admin']}><ReportsPage /></ProtectedAdminRoute>} />
              <Route path="/admin/settings" element={<ProtectedAdminRoute allowedRoles={['admin']}><SettingsPage /></ProtectedAdminRoute>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </NewsStoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
