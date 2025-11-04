import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, BookOpen, User, LogOut } from 'lucide-react';

export const EmployeLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Logique de déconnexion
    console.log('Déconnexion employé');
    navigate('/employe/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar Employé */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-800">Espace Employé</h1>
          <p className="text-sm text-gray-600 mt-1">CyberSens</p>
        </div>
        
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <NavLink 
              to="/employe/dashboard" 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-100 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <Home className="w-5 h-5" />
              Tableau de bord
            </NavLink>

            <NavLink 
              to="/employe/trainings" 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-100 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <BookOpen className="w-5 h-5" />
              Mes formations
            </NavLink>

            <NavLink 
              to="/employe/profile" 
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-blue-100 text-blue-600 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <User className="w-5 h-5" />
              Mon profil
            </NavLink>
          </div>
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </div>
      </div>
      
      {/* Contenu principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Bienvenue Employé</h2>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-medium">E</span>
              </div>
            </div>
          </div>
        </header>
        
        {/* Contenu des pages */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};