import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BarChart3, FileText, Users, Settings, LogOut, Home } from 'lucide-react';

export const DashboardLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    }
  };

  const navItems = [
    { path: '/dashboard/dashboard', icon: Home, label: 'Tableau de bord' },
    { path: '/dashboard/campaigns', icon: BarChart3, label: 'Campagnes' },
    { path: '/dashboard/reports', icon: FileText, label: 'Rapports' },
    { path: '/dashboard/employees', icon: Users, label: 'Employés' },
    { path: '/dashboard/parameters', icon: Settings, label: 'Paramètres' },
  ];

  return (
      <div className="flex h-screen bg-[var(--color-background)]">
        {/* Sidebar responsive */}
        <aside className="hidden sm:flex w-64 min-h-screen flex-col gap-2 bg-[#f7fafd] border-r border-[#e5eaf0] px-6 py-8">
        <div className="flex justify-center items-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-40 h-40"
          />
        </div>
        <nav className="flex flex-col gap-1 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium text-[#1a2433] hover:bg-[#e5eaf0] ${isActive ? 'bg-[#e5eaf0] text-[#1a2433]' : ''}`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium text-[#ef4444] hover:bg-[#fee2e2] mt-6"
          >
            <LogOut className="w-5 h-5" />
            <span>Déconnexion</span>
          </button>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
          <div className="p-2 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
