import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Connexion from '../components/Connexion';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Connexion />} />
        {/* Ajoute ici d'autres routes employé si besoin */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
