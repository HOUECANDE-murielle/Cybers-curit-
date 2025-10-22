import React from 'react';
import { Outlet } from 'react-router-dom';

const EmployeLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header employé (à personnaliser plus tard) */}
      <header className="bg-blue-700 text-white p-4 shadow">
        <h1 className="text-xl font-bold">Espace Employé</h1>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};

export { EmployeLayout };
