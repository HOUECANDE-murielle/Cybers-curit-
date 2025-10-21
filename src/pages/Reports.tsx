import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Employee {
  id: number;
  name: string;
  department: string;
  score: number;
  participation: number;
  lastActivity: string;
}

export const Reports: React.FC = () => {  // ← AJOUT de "export" ici
  const [searchTerm, setSearchTerm] = useState<string>('');
  const navigate = useNavigate();

  // Données des employés
  const employeesData: Employee[] = [
    {
      id: 1,
      name: 'Ethan Harper',
      department: 'Marketing',
      score: 85,
      participation: 92,
      lastActivity: '2024-01-15'
    },
    {
      id: 2,
      name: 'Sophie Martin',
      department: 'Sales',
      score: 78,
      participation: 88,
      lastActivity: '2024-01-14'
    },
    {
      id: 3,
      name: 'Thomas Dubois',
      department: 'IT',
      score: 92,
      participation: 95,
      lastActivity: '2024-01-16'
    },
    {
      id: 4,
      name: 'Camille Lefevre',
      department: 'HR',
      score: 81,
      participation: 84,
      lastActivity: '2024-01-13'
    },
    {
      id: 5,
      name: 'Lucas Moreau',
      department: 'Finance',
      score: 76,
      participation: 79,
      lastActivity: '2024-01-12'
    },
    {
      id: 6,
      name: 'Léa Garcia',
      department: 'Operations',
      score: 88,
      participation: 91,
      lastActivity: '2024-01-16'
    }
  ];

  const handleExportData = (): void => {
    console.log('Exporter les données');
    // Implémentez la logique d'export ici
  };

  const handleGenerateReport = (): void => {
    console.log('Générer un rapport');
    // Navigation vers NextPage.jsx
    navigate('/nextpage');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Reports and Scores</h1>
          <p className="text-gray-600 mt-2">
            Analyze campaign performance and employee engagement with detailed data visualizations.
          </p>
        </div>

        {/* Barre de recherche unifiée */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-blue-600/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search reports by campaign, employee, or date"
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-100 placeholder-blue-600/70 text-blue-600/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white focus:text-gray-900"
            />
          </div>
        </div>

        {/* 3 Cases réduites avec icônes déroulantes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8 max-w-2xl">
          {/* Case Campaign */}
          <div className="bg-gray-100 rounded-lg p-3 flex items-center justify-between border border-gray-200 hover:bg-gray-200 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center">
              <span className="font-medium text-gray-800 text-sm">Campaign</span>
            </div>
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Case Period */}
          <div className="bg-gray-100 rounded-lg p-3 flex items-center justify-between border border-gray-200 hover:bg-gray-200 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center">
              <span className="font-medium text-gray-800 text-sm">Period</span>
            </div>
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* Case Employee Group */}
          <div className="bg-gray-100 rounded-lg p-3 flex items-center justify-between border border-gray-200 hover:bg-gray-200 transition-colors duration-200 cursor-pointer">
            <div className="flex items-center">
              <span className="font-medium text-gray-800 text-sm">Employee Group</span>
            </div>
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Vue d'ensemble des performances */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Campaign Performance Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Campaigns */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500 mb-2">Total Campaigns</p>
                <p className="text-3xl font-bold text-gray-900">25</p>
              </div>
            </div>

            {/* Average Engagement Rate */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500 mb-2">Average Engagement Rate</p>
                <p className="text-3xl font-bold text-gray-900">78%</p>
              </div>
            </div>

            {/* Phishing Click Rate */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500 mb-2">Phishing Click Rate</p>
                <p className="text-3xl font-bold text-gray-900">12%</p>
              </div>
            </div>

            {/* Campaign Engagement Over Time */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-500 mb-2">Campaign Engagement Over Time</p>
                <div className="flex items-center justify-center">
                  <p className="text-3xl font-bold text-green-600">+15%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Graphiques détaillés */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Campaign Engagement Over Time */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Campaign Engagement Over Time</h3>
              <div className="text-right">
                <p className="text-2xl font-bold text-green-600">+15%</p>
                <p className="text-sm text-gray-500">Last 6 Months +15%</p>
              </div>
            </div>
            
            {/* Timeline des mois */}
            <div className="flex justify-between mb-4 px-4">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month) => (
                <span key={month} className="text-sm text-gray-500 font-medium">{month}</span>
              ))}
            </div>
            
            {/* Barres du graphique */}
            <div className="flex items-end justify-between h-32 px-4">
              {[65, 70, 75, 80, 85, 90].map((height, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-8 bg-blue-500 rounded-t transition-all duration-300 hover:bg-blue-600"
                    style={{ height: `${height}%` }}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          {/* Phishing Simulation Results */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Phishing Simulation Results</h3>
              <div className="text-right">
                <p className="text-2xl font-bold text-red-600">-5%</p>
                <p className="text-sm text-gray-500">Last 12 Months -5%</p>
              </div>
            </div>
            
            {/* Timeline des trimestres */}
            <div className="flex justify-between mb-4 px-4">
              {['Q1', 'Q2', 'Q3', 'Q4'].map((quarter) => (
                <span key={quarter} className="text-sm text-gray-500 font-medium">{quarter}</span>
              ))}
            </div>
            
            {/* Barres du graphique */}
            <div className="flex items-end justify-between h-32 px-4">
              {[25, 20, 18, 15].map((height, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-8 bg-red-500 rounded-t transition-all duration-300 hover:bg-red-600"
                    style={{ height: `${height * 3}%` }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tableau des scores des employés - TAILLE AUGMENTÉE */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Employee Scores and Participation</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Employee
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Participation
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Last Activity
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {employeesData.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-base font-medium text-gray-900">
                      {employee.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-blue-600/70">
                      {employee.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {employee.score}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                      <div className="flex items-center">
                        <div className="w-20 bg-gray-200 rounded-full h-2.5 mr-3">
                          <div 
                            className="bg-blue-600/70 h-2.5 rounded-full" 
                            style={{ width: `${employee.participation}%` }}
                          ></div>
                        </div>
                        <span className="font-medium">{employee.participation}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-gray-500">
                      {new Date(employee.lastActivity).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex gap-4">
          <button
            onClick={handleExportData}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Exporter les données
          </button>
          
          <button
            onClick={handleGenerateReport}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Générer un rapport
          </button>
        </div>
      </div>
    </div>
  );
};
// SUPPRIMEZ la ligne: export default ReportsPage;