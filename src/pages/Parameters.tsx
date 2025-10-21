import React, { useState } from 'react';

interface CompanyInfo {
  companyName: string;
  companyLogo: string;
  address: string;
  phoneNumber: string;
  contactEmail: string;
}

interface BillingOptions {
  dashboard: boolean;
  campaigns: boolean;
  users: boolean;
  library: boolean;
  settings: boolean;
}

interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolder: string;
}

interface BillingInfo {
  billingName: string;
  billingAddress: string;
  billingEmail: string;
  taxNumber: string;
}

export const Parameters: React.FC = () => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: '',
    companyLogo: '',
    address: '',
    phoneNumber: '',
    contactEmail: '',
  });

  const [billingOptions, setBillingOptions] = useState<BillingOptions>({
    dashboard: true,
    campaigns: true,
    users: true,
    library: true,
    settings: true,
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: '',
  });

  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    billingName: '',
    billingAddress: '',
    billingEmail: '',
    taxNumber: '',
  });

  const handleInputChange = (field: keyof CompanyInfo, value: string) => {
    setCompanyInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentInfoChange = (field: keyof PaymentInfo, value: string) => {
    setPaymentInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBillingInfoChange = (field: keyof BillingInfo, value: string) => {
    setBillingInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBillingOptionChange = (option: keyof BillingOptions) => {
    setBillingOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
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
                placeholder="Entrez le nom de l'entreprise"
                className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {companyInfo.companyLogo && (
                <p className="text-sm text-gray-600 mt-1">Fichier sélectionné : {companyInfo.companyLogo}</p>
              )}
            </div>

            {/* Adresse */}
            <div>
              <span className="text-black font-medium block mb-2">Adresse</span>
              <input
                type="text"
                value={companyInfo.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Entrez l'adresse complète"
                className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Numéro de téléphone */}
            <div>
              <span className="text-black font-medium block mb-2">Numéro de téléphone</span>
              <input
                type="tel"
                value={companyInfo.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                placeholder="+33 1 23 45 67 89"
                className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Adresse e-mail de contact */}
            <div>
              <span className="text-black font-medium block mb-2">Adresse e-mail de contact</span>
              <input
                type="email"
                value={companyInfo.contactEmail}
                onChange={(e) => handleInputChange('contactEmail', e.target.value)}
                placeholder="contact@entreprise.com"
                className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          
        </div>

        {/* Section Options de facturation */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-black mb-6">
            Options de facturation
          </h2>
          
          <div className="space-y-8">
            {/* Méthode de paiement */}
            <div>
              <h3 className="text-lg font-medium text-black mb-4">
                Méthode de paiement
              </h3>
              <div className="border-t border-gray-300 pt-4 space-y-4">
                <div>
                  <span className="text-black font-medium block mb-2">Numéro de carte</span>
                  <input
                    type="text"
                    value={paymentInfo.cardNumber}
                    onChange={(e) => handlePaymentInfoChange('cardNumber', e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div>
                    <span className="text-black font-medium block mb-2">Date d'expiration</span>
                    <input
                      type="text"
                      value={paymentInfo.expiryDate}
                      onChange={(e) => handlePaymentInfoChange('expiryDate', e.target.value)}
                      placeholder="MM/AA"
                      className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <span className="text-black font-medium block mb-2">CVV</span>
                    <input
                      type="text"
                      value={paymentInfo.cvv}
                      onChange={(e) => handlePaymentInfoChange('cvv', e.target.value)}
                      placeholder="123"
                      className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-black font-medium block mb-2">Titulaire de la carte</span>
                  <input
                    type="text"
                    value={paymentInfo.cardHolder}
                    onChange={(e) => handlePaymentInfoChange('cardHolder', e.target.value)}
                    placeholder="Nom complet tel qu'affiché sur la carte"
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Informations de facturation */}
            <div>
              <h3 className="text-lg font-medium text-black mb-4">
                Informations de facturation
              </h3>
              <div className="border-t border-gray-300 pt-4 space-y-4">
                <div>
                  <span className="text-black font-medium block mb-2">Nom pour la facturation</span>
                  <input
                    type="text"
                    value={billingInfo.billingName}
                    onChange={(e) => handleBillingInfoChange('billingName', e.target.value)}
                    placeholder="Nom complet ou nom de l'entreprise"
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <span className="text-black font-medium block mb-2">Adresse de facturation</span>
                  <textarea
                    value={billingInfo.billingAddress}
                    onChange={(e) => handleBillingInfoChange('billingAddress', e.target.value)}
                    placeholder="Adresse complète pour la facturation"
                    rows={3}
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <span className="text-black font-medium block mb-2">E-mail de facturation</span>
                  <input
                    type="email"
                    value={billingInfo.billingEmail}
                    onChange={(e) => handleBillingInfoChange('billingEmail', e.target.value)}
                    placeholder="facturation@entreprise.com"
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <span className="text-black font-medium block mb-2">Numéro de TVA</span>
                  <input
                    type="text"
                    value={billingInfo.taxNumber}
                    onChange={(e) => handleBillingInfoChange('taxNumber', e.target.value)}
                    placeholder="FR XX XXX XXX XXX"
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Préférences de notification */}
            <div>
              <h3 className="text-lg font-medium text-black mb-4">
                Préférences de notification
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="campaigns-notifications"
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="campaigns-notifications" className="ml-2 text-sm font-medium text-black">
                    Recevoir des notifications par e-mail pour les nouvelles campagnes
                  </label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="platform-updates"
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
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="performance-reports" className="ml-2 text-sm font-medium text-black">
                    Recevoir des notifications par e-mail pour les rapports de performance
                  </label>
                </div>
              </div>
            </div>
            {/* Bouton d'enrégistrement de modifications */}
          <div className="flex justify-end mt-8">
            <button
              onClick={() => {
                console.log('Informations sauvegardées:', companyInfo);
                alert('Paramètres sauvegardés avec succès !');
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Enregister les modifications
            </button>
          </div>

           
          </div>
        </div>

        

      </div>
    </div>
  );
};