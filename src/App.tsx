import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './entreprise/components/DashboardLayout';
import { Login } from './entreprise/pages/Login';
import { Register } from './entreprise/pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Welcome } from './entreprise/pages/Welcome';
import { Campaigns } from './entreprise/pages/Campaigns';
import { Reports } from './entreprise/pages/Reports'; // ← CORRECTION : espace supprimé
import { Employees } from './entreprise/pages/Employees';
import { Parameters } from './entreprise/pages/Parameters';
import Dashboard from './entreprise/pages/Dashboard';

function App() {
  return (
    <ThemeProvider> 
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route 
              path="/welcome " 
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
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="reports" element={<Reports />} />
              <Route path="employees" element={<Employees />} />
              <Route path="parameters" element={<Parameters />} />
            </Route>

            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;