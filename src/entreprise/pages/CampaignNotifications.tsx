import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CampaignNotifications = () => {
  const navigate = useNavigate();
  const [launchDate, setLaunchDate] = useState<string>('');
  const [launchTime, setLaunchTime] = useState<string>('');
  const [sendParticipantReminders, setSendParticipantReminders] = useState<boolean>(false);
  const [sendAdminReminders, setSendAdminReminders] = useState<boolean>(false);
  const [runTestCampaign, setRunTestCampaign] = useState<boolean>(false);

  const handleNavigation = (page: string): void => {
    switch(page) {
      case 'dashboard':
        navigate('/');
        break;
      case 'campaigns':
        navigate('/campagnes');
        break;
      case 'reports':
        navigate('/rapports');
        break;
      case 'settings':
        navigate('/parametres');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Barre de navigation en haut */}
      <nav className="bg-white border-b border-gray-200 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div>
            <h1 className="text-2xl font-bold text-black"></h1>
          </div>
          
          {/* Navigation */}
          <div className="flex space-x-8">
            <div 
              className="cursor-pointer text-black hover:text-blue-600 transition-colors duration-200 font-medium"
              onClick={() => handleNavigation('dashboard')}
            >
              Dashboard
            </div>
            <div 
              className="cursor-pointer text-black hover:text-blue-600 transition-colors duration-200 font-medium"
              onClick={() => handleNavigation('campaigns')}
            >
              Campaigns
            </div>
            <div 
              className="cursor-pointer text-black hover:text-blue-600 transition-colors duration-200 font-medium"
              onClick={() => handleNavigation('reports')}
            >
              Reports
            </div>
            <div 
              className="cursor-pointer text-black hover:text-blue-600 transition-colors duration-200 font-medium"
              onClick={() => handleNavigation('settings')}
            >
              Settings
            </div>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <div className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          
          {/* Titre principal */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-black mb-2">Schedule and Notifications</h1>
          </div>

          <div className="flex gap-8">
            
            {/* Colonne gauche - Contenu */}
            <div className="w-2/3">
              
              {/* Section Launch Date & Time */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">Launch Date & Time</h2>
                <div className="ml-5">
                  <div className="text-gray-600 mb-2">Select Date and Time</div>
                  <div className="flex gap-4">
                    <div className="border border-gray-300 rounded-lg p-3 bg-gray-50 shadow-sm w-1/2">
                      <input
                        type="text"
                        value={launchDate}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLaunchDate(e.target.value)}
                        placeholder="MM/DD/YYYY"
                        className="w-full px-4 py-2 border-0 focus:outline-none focus:ring-0 bg-transparent placeholder-blue-600/70"
                      />
                    </div>
                    <div className="border border-gray-300 rounded-lg p-3 bg-gray-50 shadow-sm w-1/2">
                      <input
                        type="text"
                        value={launchTime}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLaunchTime(e.target.value)}
                        placeholder="HH:MM"
                        className="w-full px-4 py-2 border-0 focus:outline-none focus:ring-0 bg-transparent placeholder-blue-600/70"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section Email Reminders */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">Email Reminders</h2>
                <div className="ml-5 space-y-3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={sendParticipantReminders}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSendParticipantReminders(e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-700">Send reminder emails to participants</span>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={sendAdminReminders}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSendAdminReminders(e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-700">Send reminder emails to administrators</span>
                  </div>
                </div>
              </div>

              {/* Section Test Campaign */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">Test Campaign</h2>
                <div className="ml-5">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={runTestCampaign}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRunTestCampaign(e.target.checked)}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="ml-3 text-gray-700">Run a test campaign before launch</span>
                  </div>
                </div>
              </div>

              {/* NOUVELLE SECTION : Summary */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-black mb-4">Summary</h2>
                <div className="ml-5 space-y-4">
                  {/* Campaign Name */}
                  <div>
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <span className="font-medium text-blue-600">Campaign Name</span>
                    </div>
                    <div className="ml-5 border border-gray-300 rounded-lg p-3 bg-gray-50 shadow-sm">
                      <span className="text-gray-700">Phishing Awareness Training</span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div>
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <span className="font-medium text-blue-600">Content</span>
                    </div>
                    <div className="ml-5 border border-gray-300 rounded-lg p-3 bg-gray-50 shadow-sm">
                      <span className="text-gray-700">Interactive Module</span>
                    </div>
                  </div>
                  
                  {/* Participants */}
                  <div>
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      <span className="font-medium text-blue-600">Participants</span>
                    </div>
                    <div className="ml-5 border border-gray-300 rounded-lg p-3 bg-gray-50 shadow-sm">
                      <span className="text-gray-700">All Employees</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ligne de séparation */}
              <div className="border-t border-gray-300 my-8"></div>

              {/* Boutons en bas à droite */}
              <div className="flex justify-end gap-4 mt-8">
                <button 
                  onClick={() => navigate('/campaign-next-step')}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                >
                  Retour
                </button>
                <button 
                  onClick={() => {
                    console.log('Bouton cliqué - navigation vers /nextpage');
                    navigate('/nextpage');
                  }}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                >
                  Lancer la campagne
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export { CampaignNotifications };