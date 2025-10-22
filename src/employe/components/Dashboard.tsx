import React from 'react';
import { Link } from 'react-router-dom';

const EmployeDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f7fafd] flex flex-col">
      <header className="w-full flex items-center justify-between px-8 py-4 border-b border-[#dbeafe] bg-white">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-sm" />
          <span className="font-bold text-lg text-[#1a2433]">CyberSens Employé</span>
        </div>
        <nav className="flex gap-6 items-center">
          <Link to="/employe/dashboard" className="text-[#1a2433] font-medium hover:underline">Accueil</Link>
          <Link to="/employe/campaigns" className="text-[#1a2433] font-medium hover:underline">Campagnes</Link>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Ressources</a>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Support</a>
        </nav>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-[#1a2433] mb-6">Tableau de bord</h1>
        {/* Notifications */}
        <section className="mb-6">
          <h2 className="font-semibold text-[#1a2433] mb-2">Notifications</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 bg-[#eaf1fa] rounded-lg p-3">
              <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full inline-block" />
              <div>
                <span className="font-medium text-[#1a2433]">Phishing : Campagne en cours</span>
                <p className="text-sm text-[#64748b]">Vous participez à la campagne de test Phishing en ce moment. Elle se termine le 25 juin 2024.</p>
              </div>
            </li>
            <li className="flex items-start gap-2 bg-[#f3f6fb] rounded-lg p-3">
              <span className="w-2 h-2 mt-2 bg-green-500 rounded-full inline-block" />
              <div>
                <span className="font-medium text-[#1a2433]">Nouvelle campagne</span>
                <p className="text-sm text-[#64748b]">Une nouvelle campagne d'apprentissage vient d'être lancée. Consultez votre tableau de bord pour plus de détails.</p>
              </div>
            </li>
            <li className="flex items-start gap-2 bg-[#f3f6fb] rounded-lg p-3">
              <span className="w-2 h-2 mt-2 bg-gray-400 rounded-full inline-block" />
              <div>
                <span className="font-medium text-[#1a2433]">Message important</span>
                <p className="text-sm text-[#64748b]">Veuillez terminer les nouvelles activités pour recevoir votre badge de formation.</p>
              </div>
            </li>
          </ul>
        </section>
        {/* Aperçu */}
        <section className="mb-6">
          <h2 className="font-semibold text-[#1a2433] mb-2">Aperçu</h2>
          <div className="bg-[#eaf1fa] rounded-lg p-4 flex items-center justify-between">
            <span className="text-[#64748b]">Score de sensibilisation moyen</span>
            <span className="text-2xl font-bold text-[#2563eb]">85%</span>
          </div>
        </section>
        {/* Campagnes */}
        <section className="mb-6">
          <h2 className="font-semibold text-[#1a2433] mb-2">Campagnes</h2>
          <div className="bg-white rounded-lg shadow border p-4">
            <div className="flex gap-4 mb-2">
              <button className="text-[#2563eb] font-semibold border-b-2 border-[#2563eb] pb-1">En cours</button>
              <button className="text-[#64748b] font-semibold pb-1">Terminées</button>
              <button className="text-[#64748b] font-semibold pb-1">À venir</button>
            </div>
            <table className="w-full text-sm mt-2">
              <thead>
                <tr className="text-left text-[#64748b]">
                  <th className="py-2">Nom de campagne</th>
                  <th className="py-2">Progression</th>
                  <th className="py-2">Date de fin</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-2">Phishing: Ne répondez pas à l'arnaque</td>
                  <td className="py-2">
                    <div className="w-32 bg-[#eaf1fa] rounded-full h-2">
                      <div className="bg-[#2563eb] h-2 rounded-full" style={{ width: '75%' }} />
                    </div>
                  </td>
                  <td className="py-2">25 juin 2024</td>
                </tr>
                <tr>
                  <td className="py-2">Test sur les mots de passe</td>
                  <td className="py-2">
                    <div className="w-32 bg-[#eaf1fa] rounded-full h-2">
                      <div className="bg-[#2563eb] h-2 rounded-full" style={{ width: '100%' }} />
                    </div>
                  </td>
                  <td className="py-2">15 juillet 2024</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        {/* Historique d'apprentissage */}
        <section className="mb-6">
          <h2 className="font-semibold text-[#1a2433] mb-2">Historique d'apprentissage</h2>
          <div className="bg-white rounded-lg shadow border p-4">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[#64748b]">
                  <th className="py-2">Campagne</th>
                  <th className="py-2">Résultat</th>
                  <th className="py-2">Badge</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-2">Phishing: Ne répondez pas à l'arnaque</td>
                  <td className="py-2">En cours</td>
                  <td className="py-2"><span className="inline-block w-6 h-6 bg-green-400 rounded-full" title="Badge obtenu"></span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        {/* Recommandations */}
        <section>
          <h2 className="font-semibold text-[#1a2433] mb-2">Recommandations</h2>
          <div className="bg-white rounded-lg shadow border p-4 flex items-center gap-4">
            <img src="https://img.icons8.com/ios-filled/50/lock-2.png" alt="Recommandation" className="w-16 h-16 object-contain" />
            <div>
              <p className="text-[#1a2433] font-medium">Formez-vous régulièrement sur les mots de passe</p>
              <p className="text-[#64748b] text-sm">Renforcez la sécurité de vos comptes en utilisant des mots de passe forts et uniques pour chaque service.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full h-2 bg-[#dbeafe] mt-8" />
    </div>
  );
};

export default EmployeDashboard;
