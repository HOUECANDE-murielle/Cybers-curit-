import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { ProtectedRoute } from '../../components/ProtectedRoute';
import { EmployeLayout } from '../../employe/components/EmployeLayout';

// Import des pages employé - VÉRIFIEZ CES CHEMINS
import Connexion from '../../employe/components/Connexion';
import EmployeDashboard from '../../employe/components/Dashboard';
import EmployeCampaigns from '../../employe/pages/Campaigns';
import Sensibilisation from '../../employe/components/Sensibilisation';

function App() {
  return (
    <ThemeProvider> 
      <AuthProvider>
        <Router>
          <Routes>
            {/* ===== ROUTES PUBLIQUES ===== */}
            <Route path="/employe/login" element={<Connexion />} />

            {/* ===== ROUTES PROTÉGÉES EMPLOYÉ ===== */}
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
            </Route>

            {/* ===== REDIRECTIONS PAR DÉFAUT ===== */}
            <Route path="/" element={<Navigate to="/employe/login" replace />} />
            <Route path="/login" element={<Navigate to="/employe/login" replace />} />
            <Route path="/entreprise" element={<Navigate to="/employe/login" replace />} />
            <Route path="/employe" element={<Navigate to="/employe/login" replace />} />
            
            {/* IMPORTANT: Changez cette redirection */}
            <Route path="/employe/*" element={<Navigate to="/employe/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/employe/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;