// src/employe/components/InscriptionEmployee.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const InscriptionEmployee: React.FC = () => {
  const navigate = useNavigate();

  const handleBackToLogin = () => {
    navigate('/employe/login');
  };

  return (
    <div className="min-h-screen bg-[#f7fafd] flex flex-col">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-8 py-4 border-b border-[#dbeafe] bg-white">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-sm" />
          <span className="font-bold text-lg text-[#1a2433]">CyberSens Entreprises</span>
        </div>
        <button 
          onClick={handleBackToLogin}
          className="ml-2 px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border border-[#dbeafe] hover:bg-[#dbeafe]"
        >
          Se connecter
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-2xl text-center">
          
          {/* Titre principal */}
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1a2433] mb-8">
            Accès Sécurisé Employé
          </h1>

          {/* Message d'information */}
          <div className="bg-white rounded-xl border border-[#dbeafe] p-8 mb-8">
            <p className="text-lg text-[#1a2433] leading-relaxed">
              Pour accéder à la plateforme, contactez l'administration de votre entreprise afin qu'il vous fournisse un accès autorisé.
            </p>
          </div>

          {/* Bouton de retour */}
          <button 
            onClick={handleBackToLogin}
            className="bg-[#2563eb] text-white font-semibold rounded-lg py-3 px-8 hover:bg-blue-700 transition-colors"
          >
            Retour à la connexion
          </button>

        </div>
      </main>

      <footer className="w-full h-2 bg-[#dbeafe] mt-8" />
    </div>
  );
};

export default InscriptionEmployee;