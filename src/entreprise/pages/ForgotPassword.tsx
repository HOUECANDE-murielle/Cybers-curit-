import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { KeyRound } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    await resetPassword(email);
    setSuccess(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
        <div className="flex items-center justify-center mb-8">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
            <KeyRound className="w-6 h-6 text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center mb-2" style={{ color: 'var(--color-text)' }}>
          Mot de passe oublié
        </h2>
        <p className="text-center mb-8" style={{ color: 'var(--color-textSecondary)' }}>
          Entrez votre email pour recevoir un lien de réinitialisation
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200">
            <p className="text-sm text-green-600">
              Un email de réinitialisation a été envoyé. Vérifiez votre boîte de réception.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-opacity-50 transition-all"
              style={{
                borderColor: 'var(--color-textSecondary)',
                color: 'var(--color-text)',
                backgroundColor: 'var(--color-surface)',
              }}
              placeholder="votre@email.com"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            {loading ? 'Envoi...' : 'Envoyer le lien'}
          </button>

          <div className="text-center">
            <Link
              to="/login"
              className="text-sm hover:underline"
              style={{ color: 'var(--color-primary)' }}
            >
              Retour à la connexion
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
