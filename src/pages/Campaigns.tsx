import React, { useEffect, useState } from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import { Plus, Trash2 } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

interface Campaign {
  id: string;
  name: string;
  description: string;
  budget: number;
  spent: number;
  start_date: string;
  end_date: string | null;
  status: string;
}

export const Campaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem('campaigns');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    budget: 0,
    spent: 0,
    start_date: new Date().toISOString().split('T')[0],
    end_date: '',
    status: 'active',
  });

  useEffect(() => {
    localStorage.setItem('campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCampaign: Campaign = {
      id: Date.now().toString(),
      ...formData,
    };
    setCampaigns([newCampaign, ...campaigns]);
    setShowModal(false);
    setFormData({
      name: '',
      description: '',
      budget: 0,
      spent: 0,
      start_date: new Date().toISOString().split('T')[0],
      end_date: '',
      status: 'active',
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette campagne?')) return;
    setCampaigns(campaigns.filter((c) => c.id !== id));
  };

  const lineData = {
    labels: campaigns.map((c) => c.name.substring(0, 10)),
    datasets: [
      {
        label: 'Budget',
        data: campaigns.map((c) => c.budget),
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Dépensé',
        data: campaigns.map((c) => c.spent),
        borderColor: 'rgb(239, 68, 68)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const doughnutData = {
    labels: campaigns.map((c) => c.name),
    datasets: [
      {
        label: 'Budget par campagne',
        data: campaigns.map((c) => c.budget),
        backgroundColor: [
          'rgba(37, 99, 235, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(124, 58, 237, 0.8)',
        ],
      },
    ],
  };

  if (loading) {
    return <div style={{ color: 'var(--color-text)' }}>Chargement...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text)' }}>
            Campagnes
          </h1>
          <p className="mt-1" style={{ color: 'var(--color-textSecondary)' }}>
            Gérez vos campagnes marketing
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-all"
          style={{ backgroundColor: 'var(--color-primary)' }}
        >
          <Plus className="w-5 h-5" />
          <span>Nouvelle campagne</span>
        </button>
      </div>

      {campaigns.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="p-6 rounded-xl shadow-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-text)' }}>
              Budget vs Dépenses
            </h3>
            <Line data={lineData} />
          </div>

          <div className="p-6 rounded-xl shadow-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-text)' }}>
              Répartition du budget
            </h3>
            <Doughnut data={doughnutData} />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            style={{ backgroundColor: 'var(--color-surface)' }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold" style={{ color: 'var(--color-text)' }}>
                {campaign.name}
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleDelete(campaign.id)}
                  className="p-2 rounded-lg hover:bg-red-50 transition-all"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>

            <p className="mb-4" style={{ color: 'var(--color-textSecondary)' }}>
              {campaign.description}
            </p>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-textSecondary)' }}>Budget:</span>
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {campaign.budget.toLocaleString('fr-FR')} €
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-textSecondary)' }}>Dépensé:</span>
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {campaign.spent.toLocaleString('fr-FR')} €
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--color-textSecondary)' }}>Statut:</span>
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: campaign.status === 'active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                    color: campaign.status === 'active' ? 'rgb(16, 185, 129)' : 'rgb(107, 114, 128)',
                  }}
                >
                  {campaign.status === 'active' ? 'Active' : 'Terminée'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="w-full max-w-md p-6 rounded-xl" style={{ backgroundColor: 'var(--color-surface)' }}>
            <h2 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
              Nouvelle campagne
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                  Nom
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 rounded-lg border"
                  style={{ borderColor: 'var(--color-textSecondary)', color: 'var(--color-text)' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border"
                  style={{ borderColor: 'var(--color-textSecondary)', color: 'var(--color-text)' }}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                    Budget (€)
                  </label>
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                    required
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ borderColor: 'var(--color-textSecondary)', color: 'var(--color-text)' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text)' }}>
                    Dépensé (€)
                  </label>
                  <input
                    type="number"
                    value={formData.spent}
                    onChange={(e) => setFormData({ ...formData, spent: Number(e.target.value) })}
                    required
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{ borderColor: 'var(--color-textSecondary)', color: 'var(--color-text)' }}
                  />
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg text-white font-medium hover:opacity-90"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  Créer
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 rounded-lg font-medium"
                  style={{ backgroundColor: 'var(--color-textSecondary)', color: 'white' }}
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
