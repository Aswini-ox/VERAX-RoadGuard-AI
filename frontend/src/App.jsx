import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AIInsightsPage } from './pages/AIInsightsPage';
import { CameraManagementPage } from './pages/CameraManagementPage';
import { CommandCentrePage } from './pages/CommandCentrePage';
import { DataSourcesPage } from './pages/DataSourcesPage';
import { DemoControlCentrePage } from './pages/DemoControlCentrePage';
import { IncidentCentrePage } from './pages/IncidentCentrePage';
import { LandingPage } from './pages/LandingPage';
import { LiveVisionPage } from './pages/LiveVisionPage';
import { RiskIntelligenceMapPage } from './pages/RiskIntelligenceMapPage';
import { RoadInspectionPage } from './pages/RoadInspectionPage';
import { SignInPage } from './pages/SignInPage';
import { VehicleIntelligencePage } from './pages/VehicleIntelligencePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/command-centre" element={<CommandCentrePage />} />
        <Route path="/camera-management" element={<CameraManagementPage />} />
        <Route path="/live-vision" element={<LiveVisionPage />} />
        <Route path="/vehicle-intelligence" element={<VehicleIntelligencePage />} />
        <Route path="/risk-intelligence-map" element={<RiskIntelligenceMapPage />} />
        <Route path="/incident-centre" element={<IncidentCentrePage />} />
        <Route path="/ai-insights" element={<AIInsightsPage />} />
        <Route path="/road-inspection" element={<RoadInspectionPage />} />
        <Route path="/demo-control-centre" element={<DemoControlCentrePage />} />
        <Route path="/data-sources" element={<DataSourcesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
