import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { ProtectedRoute } from '../../components/ProtectedRoute';
import { DashboardLayout } from '../../components/DashboardLayout';
import { Login } from './Login';
import { Register } from './Register';
import { ForgotPassword } from './ForgotPassword';
import { Welcome } from './Welcome';
import { Campaigns } from './Campaigns';
import { Reports } from './Reports';
import { Employees } from './Employees';
import { Parameters } from './Parameters';
import { Dashboard } from './Dashboard';
import { CampaignContent } from './CampaignContent';
import { CampaignNotifications } from './CampaignNotifications';

function App() {
  return (
    <ThemeProvider> 
      <AuthProvider>
        <Router>
          <Routes>
            {/* Routes publiques */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* Routes de création de campagne (protégées) */}
            <Route 
              path="/campaign-content" 
              element={
                <ProtectedRoute>
                  <CampaignContent />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/campaign-notifications" 
              element={
                <ProtectedRoute>
                  <CampaignNotifications />
                </ProtectedRoute>
              } 
            />

            {/* Route Welcome protégée */}
            <Route 
              path="/welcome"
              element={
                <ProtectedRoute>
                  <Welcome />
                </ProtectedRoute>
              } 
            />

            {/* Layout Dashboard avec routes enfants */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              {/* Route index - redirige vers le sous-tableau de bord */}
              <Route index element={<Navigate to="/dashboard/dashboard" replace />} />
              
              {/* Routes enfants - correspondent aux liens de ta sidebar */}
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="reports" element={<Reports />} />
              <Route path="employees" element={<Employees />} />
              <Route path="parameters" element={<Parameters />} />
            </Route>

            {/* Redirections par défaut */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;