import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedAdminRoute from './components/common/ProtectedAdminRoute';

import LandingPage from './pages/LandingPage';
import VisitorHomePage from './pages/visitor/VisitorHomePage';
import NewsHomePage from './pages/news/NewsHomePage';
import NewsArticlePage from './pages/news/NewsArticlePage';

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
import VolcanoesPage from './pages/admin/VolcanoesPage';
import AiIntelligencePage from './pages/admin/AiIntelligencePage';
import DatasetsPage from './pages/admin/DatasetsPage';
import DatasetDetailPage from './pages/admin/DatasetDetailPage';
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

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Entry Screen */}
          <Route path="/" element={<LandingPage />} />

          {/* Visitor Mode */}
          <Route path="/visitor" element={<VisitorHomePage />} />

          {/* Public News & Insights */}
          <Route path="/news" element={<NewsHomePage mode="home" />} />
          <Route path="/news/latest" element={<NewsHomePage mode="latest" />} />
          <Route path="/news/category/:slug" element={<NewsHomePage mode="category" />} />
          <Route path="/news/weekly-reports" element={<NewsHomePage mode="weekly" />} />
          <Route path="/news/search" element={<NewsHomePage mode="search" />} />
          <Route path="/news/article/:id" element={<NewsArticlePage />} />

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Portal Routes (Demo Frontend Guard) */}
          <Route path="/admin" element={<ProtectedAdminRoute><AdminOverviewPage /></ProtectedAdminRoute>} />
          <Route path="/admin/map" element={<ProtectedAdminRoute><GlobalMapPage /></ProtectedAdminRoute>} />
          <Route path="/admin/hazards" element={<ProtectedAdminRoute><HazardMonitoringPage /></ProtectedAdminRoute>} />
          <Route path="/admin/floods" element={<ProtectedAdminRoute><FloodsPage /></ProtectedAdminRoute>} />
          <Route path="/admin/wildfires" element={<ProtectedAdminRoute><WildfiresPage /></ProtectedAdminRoute>} />
          <Route path="/admin/earthquakes" element={<ProtectedAdminRoute><EarthquakesPage /></ProtectedAdminRoute>} />
          <Route path="/admin/extreme-weather" element={<ProtectedAdminRoute><ExtremeWeatherPage /></ProtectedAdminRoute>} />
          <Route path="/admin/heatwaves" element={<ProtectedAdminRoute><HeatwavesPage /></ProtectedAdminRoute>} />
          <Route path="/admin/storms" element={<ProtectedAdminRoute><StormsPage /></ProtectedAdminRoute>} />
          <Route path="/admin/volcanoes" element={<ProtectedAdminRoute><VolcanoesPage /></ProtectedAdminRoute>} />
          <Route path="/admin/ai" element={<ProtectedAdminRoute><AiIntelligencePage /></ProtectedAdminRoute>} />
          <Route path="/admin/risk-assessment" element={<ProtectedAdminRoute><RiskAssessmentPage /></ProtectedAdminRoute>} />
          <Route path="/admin/early-warning" element={<ProtectedAdminRoute><EarlyWarningPage /></ProtectedAdminRoute>} />
          <Route path="/admin/analytics" element={<ProtectedAdminRoute><EnvironmentalAnalyticsPage /></ProtectedAdminRoute>} />
          <Route path="/admin/historical" element={<ProtectedAdminRoute><HistoricalDataPage /></ProtectedAdminRoute>} />
          <Route path="/admin/datasets" element={<ProtectedAdminRoute><DatasetsPage /></ProtectedAdminRoute>} />
          <Route path="/admin/datasets/:id" element={<ProtectedAdminRoute><DatasetDetailPage /></ProtectedAdminRoute>} />
          <Route path="/admin/data-sources" element={<ProtectedAdminRoute><DataSourcesPage /></ProtectedAdminRoute>} />
          <Route path="/admin/reports" element={<ProtectedAdminRoute><ReportsPage /></ProtectedAdminRoute>} />
          <Route path="/admin/settings" element={<ProtectedAdminRoute><SettingsPage /></ProtectedAdminRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
