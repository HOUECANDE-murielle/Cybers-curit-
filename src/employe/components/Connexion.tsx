import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Connexion: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ici tu peux ajouter ta logique d'authentification
    console.log('Connexion attempt:', { email, password });
    
    // Redirection vers le dashboard employé après connexion
    navigate('/employe/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f7fafd] flex flex-col">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-8 py-4 border-b border-[#dbeafe] bg-white">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded-sm" />
          <span className="font-bold text-lg text-[#1a2433]">CyberSens Entreprises</span>
        </div>
        <nav className="flex gap-6 items-center">
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Accueil</a>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Campagnes</a>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Ressources</a>
          <a href="#" className="text-[#1a2433] font-medium hover:underline">Support</a>
          <button className="ml-2 px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border border-[#dbeafe] hover:bg-[#dbeafe]">S'inscrire</button>
        </nav>
      </header>
      {/* Main */}
      <main className="flex-1 flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1a2433] mb-8 mt-8">Accès Sécurisé Employé</h1>
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Mot de passe"
            className="w-full rounded-xl border-none bg-[#eaf1fa] px-4 py-3 text-[#2563eb] text-base font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <div className="flex justify-between items-center">
            <a href="#" className="text-[#2563eb] text-sm hover:underline">Mot de passe oublié ?</a>
          </div>
          <button 
            type="submit" 
            className="w-full bg-[#2563eb] text-white font-semibold rounded-lg py-3 mt-2 hover:bg-blue-700 transition-colors"
          >
            Se Connecter
          </button>
        </form>
        <div className="mt-8 w-full max-w-md">
          <div className="flex items-center justify-center mb-4 text-[#64748b]">Ou se connecter avec</div>
          <div className="flex gap-4 mb-4">
            <button 
              type="button"
              onClick={() => navigate('/employe/dashboard')}
              className="flex-1 px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border-none hover:bg-[#dbeafe]"
            >
              SSO
            </button>
            <button 
              type="button"
              onClick={() => navigate('/employe/dashboard')}
              className="flex-1 px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-semibold border-none hover:bg-[#dbeafe]"
            >
              Code Unique
            </button>
          </div>
          <div className="text-center text-[#64748b] text-sm">
            Pas de compte ? <a href="#" className="text-[#2563eb] font-medium hover:underline">S'inscrire</a>
          </div>
        </div>
      </main>
      <footer className="w-full h-2 bg-[#dbeafe] mt-8" />
    </div>
  );
};

export default Connexion;
