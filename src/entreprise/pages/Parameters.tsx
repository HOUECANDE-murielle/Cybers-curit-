import React, { useState } from 'react';

interface CompanyInfo {
  companyName: string;
  companyLogo: string;
  address: string;
  phoneNumber: string;
  contactEmail: string;
}

interface NotificationPreferences {
  newCampaigns: boolean;
  platformUpdates: boolean;
  performanceReports: boolean;
}

export const Parameters: React.FC = () => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: '',
    companyLogo: '',
    address: '',
    phoneNumber: '',
    contactEmail: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('');
  const [billingInfo, setBillingInfo] = useState('');
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPreferences>({
    newCampaigns: false,
    platformUpdates: false,
    performanceReports: false,
  });

  const handleInputChange = (field: keyof CompanyInfo, value: string) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (pref: keyof NotificationPreferences) => {
    setNotificationPrefs(prev => ({
      ...prev,
      [pref]: !prev[pref]
    }));
  };

  const handleSave = () => {
    console.log('Paramètres sauvegardés:', {
      companyInfo,
      paymentMethod,
      billingInfo,
      notificationPrefs
    });
    alert('Paramètres sauvegardés avec succès !');
  };

  return (
    <div className="min-h-screen bg-white py-8 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Titre principal */}
        <h1 className="text-3xl font-bold text-black mb-8">
          Paramètres de l'entreprise
        </h1>

        {/* Section Informations de l'entreprise */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-6">
            Informations de l'entreprise
          </h2>
          
          <div className="space-y-6">
            {/* Nom de l'entreprise */}
            <div>
              <span className="text-black font-medium block mb-2">Nom de l'entreprise</span>
              <input
                type="text"
                value={companyInfo.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Logo de l'entreprise */}
            <div>
              <span className="text-black font-medium block mb-2">Logo de l'entreprise</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleInputChange('companyLogo', file.name);
                  }
                }}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Adresse */}
            <div>
              <span className="text-black font-medium block mb-2">Adresse</span>
              <input
                type="text"
                value={companyInfo.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Numéro de téléphone */}
            <div>
              <span className="text-black font-medium block mb-2">Numéro de téléphone</span>
              <input
                type="tel"
                value={companyInfo.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Adresse e-mail de contact */}
            <div>
              <span className="text-black font-medium block mb-2">Adresse e-mail de contact</span>
              <input
                type="email"
                value={companyInfo.contactEmail}
                onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Section Options de facturation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-6">
            Options de facturation
          </h2>
          
          <div className="space-y-6">
            {/* Méthode de paiement */}
            <div>
              <span className="text-black font-medium block mb-2">Méthode de paiement</span>
              <input
                type="text"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Informations de facturation */}
            <div>
              <span className="text-black font-medium block mb-2">Informations de facturation</span>
              <input
                type="text"
                value={billingInfo}
                onChange={(e) => setBillingInfo(e.target.value)}
                className="w-full max-w-md border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Préférences de notification */}
            <div>
              <h3 className="text-xl font-bold text-black mb-4">
                Préférences de notification
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="new-campaigns"
                    checked={notificationPrefs.newCampaigns}
                    onChange={() => handleNotificationChange('newCampaigns')}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="new-campaigns" className="ml-2 text-sm font-medium text-black">
                    Recevoir des notifications par e-mail pour les nouvelles campagnes
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="platform-updates"
                    checked={notificationPrefs.platformUpdates}
                    onChange={() => handleNotificationChange('platformUpdates')}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="platform-updates" className="ml-2 text-sm font-medium text-black">
                    Recevoir des notifications par e-mail pour les mises à jour de la plateforme
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="performance-reports"
                    checked={notificationPrefs.performanceReports}
                    onChange={() => handleNotificationChange('performanceReports')}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="performance-reports" className="ml-2 text-sm font-medium text-black">
                    Recevoir des notifications par e-mail pour les rapports de performance
                  </label>
                </div>
              </div>
            </div>

            {/* Ligne de séparation */}
            <div className="border-t border-gray-300 my-6"></div>

            {/* Bouton d'enregistrement */}
            <div className="flex justify-start">
              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Enregistrer les modifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};