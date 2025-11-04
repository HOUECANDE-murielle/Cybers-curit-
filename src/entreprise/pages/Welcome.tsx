import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Shield, BookOpen } from 'lucide-react';

export const Welcome: React.FC = () => {
  const navigate = useNavigate();

  // Debug: Vérifier que le composant est bien monté
  useEffect(() => {
    console.log('✅ Welcome component mounted');
  }, []);

  const handleNext = (): void => {
    console.log('🎯 Next button clicked - navigating to /dashboard');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white py-6 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* En-tête avec titre seulement */}
        <div className="flex justify-between items-start mb-4">
          {/* Titre principal */}
          <div className="text-left">
            <h1 className="text-2xl font-bold text-gray-900">
              CyberSens Entreprises
            </h1>
          </div>
        </div>

        {/* Sous-titre "Bienvenue, Sophie!" */}
        <div className="text-left mb-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Bienvenue, Sophie!
          </h2>
        </div>

        {/* Paragraphe de description */}
        <div className="text-left mb-8">
          <p className="text-gray-700 text-base leading-relaxed">
            Nous sommes ravis de vous accueillir sur CyberSens, votre plateforme dédiée à la cybersécurité. Explorez nos ressources et formations pour renforcer votre posture de sécurité.
          </p>
        </div>

        {/* Section fonctionnalités */}
        <div className="mb-8">
          <p className="text-gray-900 font-medium mb-4">
            <strong>Commencez par explorer les fonctionnalités clés de la plateforme :</strong>
          </p>
          
          <div className="space-y-3 ml-4">
            {/* Formation */}
            <div className="flex items-start">
              <div className="mt-1 mr-3 flex items-center justify-center w-10 h-10 rounded-lg bg-[#f7fafd]">
                <GraduationCap className="w-6 h-6 text-[#222A36]" />
              </div>
              <div>
                <span className="text-gray-900 font-medium">Formations</span>
                <p className="text-gray-700 text-sm mt-0 leading-snug">
                  Accédez à des modules de formation interactifs couvrant divers aspects de la cybersécurité.
                </p>
              </div>
            </div>

            {/* Simulations */}
            <div className="flex items-start">
              <div className="mt-1 mr-3 flex items-center justify-center w-10 h-10 rounded-lg bg-[#f7fafd]">
                <Shield className="w-6 h-6 text-[#222A36]" />
              </div>
              <div>
                <span className="text-gray-900 font-medium">Simulations</span>
                <p className="text-gray-700 text-sm mt-0 leading-snug">
                  Participez à des simulations d'attaques pour tester vos connaissances et améliorer votre réactivité.
                </p>
              </div>
            </div>

            {/* Ressources */}
            <div className="flex items-start">
              <div className="mt-1 mr-3 flex items-center justify-center w-10 h-10 rounded-lg bg-[#f7fafd]">
                <BookOpen className="w-6 h-6 text-[#222A36]" />
              </div>
              <div>
                <span className="text-gray-900 font-medium">Ressources</span>
                <p className="text-gray-700 text-sm mt-0 leading-snug">
                  Consultez notre bibliothèque de ressources pour des conseils pratiques et des informations à jour.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-300 my-6"></div>

        {/* Conseils pour démarrer */}
        <div>
          <h3 className="text-gray-900 font-medium mb-3">
            <strong>Conseils pour démarrer</strong>
          </h3>
          
          <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-2">
            <li>
              <span className="font-medium">Suivez le tutoriel vidéo ci-dessous</span> pour une présentation rapide de la plateforme.
            </li>
            <li>
              <span className="font-medium">Commencez par le module de formation</span> "Introduction à la cybersécurité".
            </li>
            <li>
              <span className="font-medium">Participez à votre première simulation</span> d'hameçonnage.
            </li>
          </ol>

          {/* Espace pour le tutoriel vidéo */}
          <div className="mt-4 bg-gray-100 rounded border border-gray-300 p-6 text-center">
            <p className="text-gray-500 text-sm">🎬 Espace dédié au tutoriel vidéo</p>
          </div>

          {/* Bouton Suivant déplacé ici, en bas de la section vidéo */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleNext}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium transition-colors duration-200"
            >
              Suivant
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};