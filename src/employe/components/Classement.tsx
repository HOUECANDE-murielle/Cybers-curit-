// src/employe/pages/Classement.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Star, ArrowLeft } from 'lucide-react';

const Classement: React.FC = () => {
  // Données du classement basées sur votre maquette
  const classementData = [
    { 
      position: 1, 
      nom: 'Sophia Dubois', 
      niveau: 'Expert', 
      badges: ['Trophée', 'Étoile'], 
      score: 'I050' 
    },
    { 
      position: 2, 
      nom: 'Alexandre Martin', 
      niveau: 'Avancé', 
      badges: ['Étoile'], 
      score: 'I180' 
    },
    { 
      position: 3, 
      nom: 'Camille Leclerc', 
      niveau: 'Intermédiaire', 
      badges: ['Trophée'], 
      score: 'I100' 
    },
    { 
      position: 4, 
      nom: 'Lucas Moreau', 
      niveau: 'Débutant', 
      badges: ['Étoile'], 
      score: 'I050' 
    },
    { 
      position: 5, 
      nom: 'Léa Bernard', 
      niveau: 'Débutant', 
      badges: ['Trophée'], 
      score: 'S80' 
    },
  ];

  // Fonction pour obtenir la couleur selon le niveau
  const getNiveauColor = (niveau: string) => {
    switch (niveau) {
      case 'Expert': return 'text-green-600';
      case 'Avancé': return 'text-blue-600';
      case 'Intermédiaire': return 'text-yellow-600';
      case 'Débutant': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  // Fonction pour obtenir l'icône du badge
  const getBadgeIcon = (badge: string) => {
    if (badge === 'Trophée') {
      return ;
    }
    if (badge === 'Étoile') {
      return ;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-white py-8">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* En-tête avec bouton retour */}
        {/* <div className="flex items-center justify-between mb-8">
          <Link 
            to="/employe/campaigns" 
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </Link>
        </div> */}

        {/* Titre principal */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Classement Interne
        </h1>

        {/* Sous-titre Service */}
        <h2 className="text-xl font-semibold text-gray-700 mb-8 text-center">
          Mon Service: Marketing
        </h2>

        {/* Tableau du classement */}
        <div className="bg-white border border-gray-300 rounded-lg overflow-hidden mb-6">
          {/* En-tête du tableau */}
          <div className="grid grid-cols-5 bg-gray-100 border-b border-gray-300 py-3 px-4 font-semibold text-gray-800">
            <div className="text-center">Position</div>
            <div className="text-center">Nom</div>
            <div className="text-center">Niveau</div>
            <div className="text-center">Badges</div>
            <div className="text-center">Score</div>
          </div>
          
          {/* Lignes du tableau */}
          {classementData.map((joueur, index) => (
            <div 
              key={joueur.position}
              className={`grid grid-cols-5 py-3 px-4 ${
                index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
              } ${index < classementData.length - 1 ? 'border-b border-gray-200' : ''}`}
            >
              {/* Position */}
              <div className="text-center font-medium text-gray-900 flex items-center justify-center">
                {joueur.position}
              </div>
              
              {/* Nom */}
              <div className="text-center text-gray-800 flex items-center justify-center">
                {joueur.nom}
              </div>
              
              {/* Niveau */}
              <div className={`text-center font-medium flex items-center justify-center ${getNiveauColor(joueur.niveau)}`}>
                {joueur.niveau}
              </div>
              
              {/* Badges */}
              <div className="text-center flex items-center justify-center gap-1">
                {joueur.badges.map((badge, badgeIndex) => (
                  <div key={badgeIndex} className="flex items-center gap-1">
                    {getBadgeIcon(badge)}
                    <span className="text-sm text-gray-600">{badge}</span>
                    {badgeIndex < joueur.badges.length - 1 && <span>,</span>}
                  </div>
                ))}
              </div>
              
              {/* Score */}
              <div className="text-center font-bold text-gray-900 flex items-center justify-center">
                {joueur.score}
              </div>
            </div>
          ))}
        </div>

        {/* Date de mise à jour */}
        <div className="text-center text-gray-500 text-sm mb-8">
          Dernière mise à jour: 15 mai 2024
        </div>

        {/* Navigation en bas */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 py-4">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex justify-between items-center">
              
              {/* Liens de navigation */}
              <div className="flex space-x-8">
                <Link to="/employe/dashboard" className="text-gray-700 hover:text-gray-900 font-medium">
                  Accueil
                </Link>
                <Link to="/employe/campaigns" className="text-gray-700 hover:text-gray-900 font-medium">
                  Campagnes
                </Link>
                <button className="text-gray-700 hover:text-gray-900 font-medium">
                  Ressources
                </button>
                <button className="text-gray-700 hover:text-gray-900 font-medium">
                  Support
                </button>
              </div>

              {/* Bouton Classement (actif) */}
              <button className="flex items-center gap-2 bg-[#2563eb] text-white font-semibold py-2 px-4 rounded-lg">
                
                Classement
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Classement;