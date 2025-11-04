import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  // DEBUG - Vérifier que le composant est monté
  useEffect(() => {
    console.log('✅ Login component mounted');
    console.log('📧 Current auth context:', { signIn: typeof signIn });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    console.log('🔄 Login attempt with:', { email, password });

    try {
      // Appel de la fonction de connexion
      await signIn(email, password);
      console.log('✅ Login successful, redirecting to /welcome');
      
      // Redirection vers la page de bienvenue après connexion réussie
      navigate('/welcome');
    } catch (err: any) {
      // Gestion des erreurs
      console.error('❌ Login error:', err);
      setError(err.message || 'Erreur lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* Titre principal */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenue sur CyberSens Entreprises
          </h1>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-600 text-center">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 space-y-6 bg-white p-8 rounded-2xl shadow-lg">
          <div className="space-y-4">
            {/* Champ Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse e-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-white placeholder-gray-500"
                placeholder="saisissez votre adresse e-mail"
              />
            </div>

            {/* Champ Mot de passe */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 bg-white placeholder-gray-500"
                placeholder="saisissez votre mot de passe"
              />
            </div>
          </div>

          {/* Bouton de connexion */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>

          {/* Lien mot de passe oublié */}
          <div className="text-center pt-4 border-t border-gray-200">
            <Link
              to="/forgot-password"
              className="text-sm hover:underline text-blue-600 font-medium"
            >
              Mot de passe oublié ?
            </Link>
          </div>
        </form>

        {/* Section création de compte */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Vous n'avez pas de compte ?{' '}
            <Link to="/register" className="font-medium hover:underline text-blue-600">
              Créer un compte
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

