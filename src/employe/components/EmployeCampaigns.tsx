// src/employe/pages/campaign.tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trophy } from 'lucide-react';

export const EmployeCampaigns: React.FC = () => {
  const navigate = useNavigate(); // Hook pour la navigation

  // Vos données de campagnes
  const campaignsData = [
    {
      title: "Phishing : Ne mordez pas à l'hameçon",
      desc: "Apprenez à identifier les tentatives de phishing et protéger vos informations sensibles.",
      img: "/images/phishing-campaign.jpg"
    },
    {
      title: "Mots de passe : La clé de votre sécurité", 
      desc: "Chacun des mots de passe forts et uniques pour sécuriser vos comptes.",
      img: "/images/password-campaign.jpg"
    },
    {
      title: "Sécurité des appareils mobiles",
      desc: "Protégez vos smartphones et tablettes contre les menaces.",
      img: "/images/mobile-campaign.jpg"
    },
    {
      title: "Réseaux sociaux : Partagez avec prudence",
      desc: "Soyez vigilant quant aux informations que vous partagez en ligne.",
      img: "/images/social-media-campaign.jpg"
    }
  ];

  // Fonction pour générer le slug
  const getSlug = (title: string) => {
    if (title.toLowerCase().includes('phishing')) return 'phishing';
    if (title.toLowerCase().includes('mot de passe') || title.toLowerCase().includes('mots de passe')) return 'mots-de-passe';
    if (title.toLowerCase().includes('mobile')) return 'mobile';
    if (title.toLowerCase().includes('réseaux sociaux')) return 'reseaux-sociaux';
    return 'phishing';
  };

  // Fonction pour gérer le clic sur le bouton Classement
  const handleClassementClick = () => {
    navigate('/employe/classement');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Titre principal */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Campagnes de Sensibilisation
        </h1>

        {/* Liste des campagnes */}
        <div className="space-y-6 mb-12">
          {campaignsData.map((campaign, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-white rounded-lg shadow border p-6">
              <div className="flex-1">
                <h2 className="font-semibold text-lg text-[#1a2433] mb-1">{campaign.title}</h2>
                <p className="text-[#64748b] text-sm mb-4">{campaign.desc}</p>
                <Link 
                  to={`/employe/campaigns/${getSlug(campaign.title)}`} 
                  className="px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border border-[#dbeafe] hover:bg-[#dbeafe] inline-block"
                >
                  Accéder à la Campagne
                </Link>
              </div>
              <div className="flex-shrink-0 flex items-center justify-center">
                <img 
                  src={campaign.img} 
                  alt="visuel campagne" 
                  className="w-48 h-32 object-contain rounded-lg" 
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bouton Classement en bas de page, décalé vers la droite */}
        <div className="flex justify-end mb-20 mr-8">
          <button 
            onClick={handleClassementClick}
            className="flex items-center gap-3 bg-gradient-to-r from-[#2563eb] to-[#3b82f6] hover:from-[#1d4ed8] hover:to-[#2563eb] text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105 text-lg"
          >
    
            Classement
          </button>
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
                <Link to="/employe/campaigns" className="text-gray-900 font-bold">
                  Campagnes
                </Link>
                <button className="text-gray-700 hover:text-gray-900 font-medium">
                  Ressources
                </button>
                <button className="text-gray-700 hover:text-gray-900 font-medium">
                  Classement
                </button>
              </div>

              
              <div className="w-24"></div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default EmployeCampaigns;