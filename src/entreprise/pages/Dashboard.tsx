import React from 'react';

const campaigns = [
  { name: 'Campagne A', participation: 100, score: 100 },
  { name: 'Campagne B', participation: 100, score: 100 },
  { name: 'Campagne C', participation: 100, score: 100 },
];

export const Dashboard: React.FC = () => {
  const activities = [
    {
      employee: 'Alexandre Dubois',
      campaign: 'Campagne A',
      campaignLink: '#',
      status: 'Complété',
      statusColor: 'bg-[#eaf1fa] text-[#1a2433]',
      score: 92,
    },
    {
      employee: 'Sophie Martin',
      campaign: 'Campagne B',
      campaignLink: '#',
      status: 'En cours',
      statusColor: 'bg-[#eaf1fa] text-[#1a2433]',
      score: 65,
    },
    {
      employee: 'Pierre Leclerc',
      campaign: 'Campagne A',
      campaignLink: '#',
      status: 'Complété',
      statusColor: 'bg-[#eaf1fa] text-[#1a2433]',
      score: 88,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7fafd] p-2 sm:p-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#1a2433] mb-6 sm:mb-8">Tableau de bord</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="bg-[#eaf1fa] rounded-xl p-6 flex flex-col justify-center">
          <span className="text-sm text-[#1a2433] mb-2">Employés</span>
          <span className="text-3xl font-bold text-[#1a2433]">125</span>
        </div>
        <div className="bg-[#eaf1fa] rounded-xl p-6 flex flex-col justify-center">
          <span className="text-sm text-[#1a2433] mb-2">Campagnes actives</span>
          <span className="text-3xl font-bold text-[#1a2433]">3</span>
        </div>
        <div className="bg-[#eaf1fa] rounded-xl p-6 flex flex-col justify-center">
          <span className="text-sm text-[#1a2433] mb-2">Taux de participation</span>
          <span className="text-3xl font-bold text-[#1a2433]">85%</span>
        </div>
        <div className="bg-[#eaf1fa] rounded-xl p-6 flex flex-col justify-center">
          <span className="text-sm text-[#1a2433] mb-2">Score moyen</span>
          <span className="text-3xl font-bold text-[#1a2433]">78%</span>
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-[#1a2433] mb-4 sm:mb-6">Aperçu des campagnes</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="bg-white rounded-xl border border-[#e5eaf0] p-5">
          <h3 className="font-semibold text-[#1a2433] mb-4">Participation par campagne</h3>
          <div className="flex gap-6 items-end h-32 mb-2">
            {campaigns.map((c) => (
              <div key={c.name} className="flex flex-col items-center w-1/3">
                <div className="w-16 h-28 flex items-end justify-center">
                  <div
                    className="w-16  bg-[#eaf1fa] flex items-end justify-center border-t-2 border-black/30"
                    style={{ height: `${c.participation}%` }}
                  >
                    <div
                      className="w-full bg-gray-200 "
                      style={{ height: '100%' }}
                    />
                  </div>
                </div>
                <span className="text-xs text-[#1a2433] mt-2 font-medium">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-[#e5eaf0] p-6">
          <h3 className="font-semibold text-[#1a2433] mb-4">Scores moyens par campagne</h3>
          <div className="flex gap-5 items-end h-32 mb-2">
            {campaigns.map((c) => (
              <div key={c.name} className="flex flex-col items-center w-1/3">
                <div className="w-16 h-28 flex items-end justify-center">
                  <div
                    className="w-16 bg-[#eaf1fa] flex items-end justify-center border-t-2 border-black/30"
                    style={{ height: `${c.score}%` }}
                  >
                    <div
                      className="w-full bg-gray-200 "
                      style={{ height: '100%' }}
                    />
                  </div>
                </div>
                <span className="text-xs text-[#1a2433] mt-2 font-medium">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-[#1a2433] mb-4 sm:mb-6">Activité récente</h2>
      <div className="bg-white rounded-xl border border-[#e5eaf0] p-1 sm:p-2">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[#1a2433] text-base font-semibold">
              <th className="py-4 px-6">Employé</th>
              <th className="py-4 px-6">Campagne</th>
              <th className="py-4 px-6">Statut</th>
              <th className="py-4 px-6">Score</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((a, idx) => (
              <tr key={idx} className="border-b last:border-b-0">
                <td className="py-4 px-6 text-[#1a2433] font-medium">{a.employee}</td>
                <td className="py-4 px-6">
                  <a href={a.campaignLink} className="text-[#2563eb] hover:underline font-medium">{a.campaign}</a>
                </td>
                <td className="py-4 px-6">
                  <span className="px-4 py-2 rounded-lg bg-[#eaf1fa] text-[#1a2433] font-medium text-sm">{a.status}</span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-[#e5eaf0] rounded-full overflow-hidden">
                      <div
                        className="h-2 bg-[#2563eb] rounded-full"
                        style={{ width: `${a.score}%` }}
                      />
                    </div>
                    <span className="font-semibold text-[#1a2433]">{a.score}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};