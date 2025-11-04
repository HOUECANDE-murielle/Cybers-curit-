import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { ProtectedRoute } from '../../components/ProtectedRoute';
// import { DashboardLayout } from '../../components/DashboardLayout'; // COMMENTÉ - ENTREPRISE
import { EmployeLayout } from '../../employe/components/EmployeLayout'; // DÉCOMMENTÉ - EMPLOYÉ

// Import des pages entreprise - COMMENTÉES
// import { Login } from './Login';
// import { Register } from './Register';
// import { ForgotPassword } from './ForgotPassword';
// import { Welcome } from './Welcome';
// import { Campaigns } from './Campaigns';
// import { Reports } from './Reports';
// import { Employees } from './Employees';
// import { Parameters } from './Parameters';
// import { Dashboard } from './Dashboard';
// import { CampaignContent } from './CampaignContent';
// import { CampaignNotifications } from './CampaignNotifications';

// Import des pages employé - DÉCOMMENTÉES
import Connexion from '../../employe/components/Connexion';
import EmployeDashboard from '../../employe/components/Dashboard';
import EmployeCampaigns from '../../employe/components/EmployeCampaigns';
import Sensibilisation from '../../employe/components/Sensibilisation';
import Classement from '../../employe/components/Classement';
import Inscription from '../../employe/components/InscriptionEmployee'

function App() {
  return (
    <ThemeProvider> 
      <AuthProvider>
        <Router>
          <Routes>
            {/* ===== ROUTES PUBLIQUES ===== */}
            
            {/* Routes de connexion entreprise - COMMENTÉES */}
            {/* <Route path="/login" element={<Login />} /> */}
            {/* <Route path="/register" element={<Register />} /> */}
            {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}
            
            {/* Routes de connexion employé - DÉCOMMENTÉES */}
            <Route path="/employe/login" element={<Connexion />} />

            {/* ===== ROUTES PROTÉGÉES ENTREPRISE - COMMENTÉES ===== */}
            
            {/* <Route 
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

            <Route 
              path="/welcome"
              element={
                <ProtectedRoute>
                  <Welcome />
                </ProtectedRoute>
              } 
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/dashboard/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="reports" element={<Reports />} />
              <Route path="employees" element={<Employees />} />
              <Route path="parameters" element={<Parameters />} />
            </Route> */}

            {/* ===== ROUTES PROTÉGÉES EMPLOYÉ - DÉCOMMENTÉES ===== */}

            {/* Layout EMPLOYÉ avec routes enfants - DÉCOMMENTÉ */}
            <Route
              path="/employe"
              element={
                <ProtectedRoute>
                  <EmployeLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/employe/dashboard" replace />} />
              <Route path="dashboard" element={<EmployeDashboard />} />
              <Route path="campaigns" element={<EmployeCampaigns />} />
              <Route path="campaigns/:slug" element={<Sensibilisation />} />
                <Route path="classement" element={<Classement />} />
                <Route path="Inscription" element={<Inscription />} />
            </Route>

            {/* ===== REDIRECTIONS PAR DÉFAUT ===== */}
            
            {/* Rediriger vers l'espace EMPLOYÉ au lieu de l'espace entreprise */}
            <Route path="/" element={<Navigate to="/employe/login" replace />} />
            <Route path="/login" element={<Navigate to="/employe/login" replace />} />
            <Route path="/entreprise" element={<Navigate to="/employe/login" replace />} />
            <Route path="*" element={<Navigate to="/employe/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;