import React from 'react';
import { useParams, Link } from 'react-router-dom';

const campaignDetails = {
  phishing: {
    title: "Phishing : Ne mordez pas à l'hameçon",
    desc: "Apprenez à identifier les tentatives de phishing et protégez vos informations sensibles.",
    img: "https://img.icons8.com/fluency/96/secured-letter.png",
    content: (
      <>
        <h2 className="text-xl font-bold mb-4">Qu'est-ce que le phishing ?</h2>
        <p className="mb-4">Le phishing est une technique utilisée par des cybercriminels pour obtenir des informations sensibles (mots de passe, numéros de carte bancaire, etc.) en se faisant passer pour une entité de confiance.</p>
        <ul className="list-disc pl-6 mb-4 text-[#64748b]">
          <li>Vérifiez toujours l'adresse de l'expéditeur.</li>
          <li>Ne cliquez jamais sur un lien suspect.</li>
          <li>Ne communiquez jamais vos identifiants par email.</li>
        </ul>
        <img src="https://img.icons8.com/fluency/144/secured-letter.png" alt="Phishing" className="w-48 h-48 mx-auto my-6" />
        <p className="mb-4">Restez vigilant et signalez tout message suspect à votre service informatique.</p>
      </>
    )
  },
  password: {
    title: "Mots de passe : La clé de votre sécurité",
    desc: "Créez des mots de passe forts et uniques pour sécuriser vos comptes.",
    img: "https://img.icons8.com/fluency/96/password1.png",
    content: (
      <>
        <h2 className="text-xl font-bold mb-4">Comment créer un bon mot de passe ?</h2>
        <ul className="list-disc pl-6 mb-4 text-[#64748b]">
          <li>Utilisez au moins 12 caractères.</li>
          <li>Mélangez lettres, chiffres et symboles.</li>
          <li>N'utilisez pas le même mot de passe pour plusieurs comptes.</li>
        </ul>
        <img src="https://img.icons8.com/fluency/144/password1.png" alt="Password" className="w-48 h-48 mx-auto my-6" />
        <p className="mb-4">Un gestionnaire de mots de passe peut vous aider à les stocker en toute sécurité.</p>
      </>
    )
  },
  mobile: {
    title: "Sécurité des appareils mobiles",
    desc: "Protégez vos smartphones et tablettes contre les menaces.",
    img: "https://img.icons8.com/fluency/96/tablet-security.png",
    content: (
      <>
        <h2 className="text-xl font-bold mb-4">Sécuriser vos appareils mobiles</h2>
        <ul className="list-disc pl-6 mb-4 text-[#64748b]">
          <li>Activez le verrouillage par code ou biométrie.</li>
          <li>Mettez à jour régulièrement vos applications et votre système.</li>
          <li>Installez uniquement des applications de sources fiables.</li>
        </ul>
        <img src="https://img.icons8.com/fluency/144/tablet-security.png" alt="Mobile" className="w-48 h-48 mx-auto my-6" />
        <p className="mb-4">En cas de perte, contactez rapidement votre service informatique.</p>
      </>
    )
  },
  social: {
    title: "Réseaux sociaux : Partagez avec prudence",
    desc: "Soyez vigilant quant aux informations que vous partagez en ligne.",
    img: "https://img.icons8.com/fluency/96/share-2.png",
    content: (
      <>
        <h2 className="text-xl font-bold mb-4">Sécurité sur les réseaux sociaux</h2>
        <ul className="list-disc pl-6 mb-4 text-[#64748b]">
          <li>Réglez la confidentialité de vos profils.</li>
          <li>Ne partagez pas d'informations sensibles publiquement.</li>
          <li>Méfiez-vous des demandes d'ajout d'inconnus.</li>
        </ul>
        <img src="https://img.icons8.com/fluency/144/share-2.png" alt="Social" className="w-48 h-48 mx-auto my-6" />
        <p className="mb-4">Protégez votre réputation et vos données personnelles.</p>
      </>
    )
  },
};

const slugMap = {
  "phishing": "phishing",
  "mots-de-passe": "password",
  "mobile": "mobile",
  "reseaux-sociaux": "social"
};

const Sensibilisation: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  // Debug
  console.log("Slug reçu dans Sensibilisation:", slug);
  
  if (!slug) {
    return (
      <div className="min-h-screen bg-[#f7fafd] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Erreur</h1>
          <p className="text-[#64748b] mb-6">Aucune campagne spécifiée.</p>
          <Link to="/employe/campaigns" className="px-6 py-2 rounded-lg bg-[#2563eb] text-white font-semibold hover:bg-blue-700 transition-colors">
            Retour aux campagnes
          </Link>
        </div>
      </div>
    );
  }

  const key = slugMap[slug as keyof typeof slugMap] || 'phishing';
  const details = campaignDetails[key as keyof typeof campaignDetails];

  if (!details) {
    return (
      <div className="min-h-screen bg-[#f7fafd] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1a2433] mb-4">Campagne non trouvée</h1>
          <p className="text-[#64748b] mb-6">La campagne "{slug}" n'existe pas.</p>
          <Link to="/employe/campaigns" className="px-6 py-2 rounded-lg bg-[#2563eb] text-white font-semibold hover:bg-blue-700 transition-colors">
            Retour aux campagnes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7fafd] flex flex-col">
      <header className="w-full flex items-center justify-between px-8 py-4 border-b border-[#dbeafe] bg-white">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-sm" />
          <span className="font-bold text-lg text-[#1a2433]">CyberSafe Co</span>
        </div>
        <nav className="flex gap-6 items-center">
          <Link to="/employe/dashboard" className="text-[#1a2433] font-medium hover:underline">Accueil</Link>
          <Link to="/employe/campaigns" className="text-[#1a2433] font-medium hover:underline">Campagnes</Link>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Ressources</a>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Support</a>
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center ml-2">
            <img src="https://img.icons8.com/ios-filled/50/user-male-circle.png" alt="avatar" className="w-7 h-7 rounded-full" />
          </div>
        </nav>
      </header>
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-[#1a2433] mb-4">{details.title}</h1>
        <p className="text-[#64748b] mb-6">{details.desc}</p>
        <div className="bg-white rounded-lg shadow border p-6">
          {details.content}
        </div>
        <div className="flex justify-end mt-8">
          <Link to="/employe/campaigns" className="px-6 py-2 rounded-lg bg-[#2563eb] text-white font-semibold hover:bg-blue-700 transition-colors">
            Retour aux campagnes
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Sensibilisation;
