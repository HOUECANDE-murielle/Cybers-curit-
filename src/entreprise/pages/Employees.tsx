import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Employee {
  id: number;
  name: string;
  email: string;
  unit: string;
  role: string;
  status: string;
  lastActivity: string;
}

export const Employees: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const navigate = useNavigate();

  const employees: Employee[] = [
    {
      id: 1,
      name: 'Sophie Martin',
      email: 'sophie.martin@example.com',
      unit: 'Marketing',
      role: 'Chef d\'équipe',
      status: 'Actif',
      lastActivity: 'Il y a 2 jours'
    },
    {
      id: 2,
      name: 'Thomas Dubois',
      email: 'thomas.dubois@example.com',
      unit: 'Ventes',
      role: 'Rep. des ventes',
      status: 'Actif',
      lastActivity: 'Il y a 5 jours'
    },
    {
      id: 3,
      name: 'Camille Lefevre',
      email: 'camille.lefevre@example.com',
      unit: 'RH',
      role: 'Recruteur',
      status: 'Actif',
      lastActivity: 'Il y a 1 jour'
    },
    {
      id: 4,
      name: 'Lucas Moreau',
      email: 'lucas.moreau@example.com',
      unit: 'IT',
      role: 'Ingénieur',
      status: 'Actif',
      lastActivity: 'Il y a 3 jours'
    },
    {
      id: 5,
      name: 'Léa Garcia',
      email: 'lea.garcia@example.com',
      unit: 'Support',
      role: 'Agent',
      status: 'Actif',
      lastActivity: 'Il y a 4 jours'
    },
    {
      id: 6,
      name: 'Antoine Roux',
      email: 'antoine.roux@example.com',
      unit: 'Finance',
      role: 'Analyste',
      status: 'Actif',
      lastActivity: 'Il y a 2 jours'
    },
    {
      id: 7,
      name: 'Manon Chevalier',
      email: 'manon.chevalier@example.com',
      unit: 'Opérations',
      role: 'Gestionnaire',
      status: 'Actif',
      lastActivity: 'Il y a 1 jour'
    },
    {
      id: 8,
      name: 'Hugo Lambert',
      email: 'hugo.lambert@example.com',
      unit: 'Produit',
      role: 'Chef de produit',
      status: 'Actif',
      lastActivity: 'Il y a 3 jours'
    },
    {
      id: 9,
      name: 'Clara Blanc',
      email: 'clara.blanc@example.com',
      unit: 'Juridique',
      role: 'Conseiller',
      status: 'Actif',
      lastActivity: 'Il y a 5 jours'
    },
    {
      id: 10,
      name: 'Nathan Roy',
      email: 'nathan.roy@example.com',
      unit: 'Communication',
      role: 'Spécialiste',
      status: 'Actif',
      lastActivity: 'Il y a 2 jours'
    }
  ];

  const handleEdit = (employeeId: number): void => {
    console.log('Modifier employé:', employeeId);
    // Implémentez la logique de modification ici
  };

  const handleAddEmployee = (): void => {
    navigate('/ajouter-employe');
  };

  const handleImportCSV = (): void => {
    console.log('Importer des employés (CSV)');
    // Implémentez la logique d'import CSV ici
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  // Filtrer les employés basé sur la recherche
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Employés</h1>
          <p className="text-blue-600/70 mt-2">Gérez les employés de votre organisation</p>
        </div>

        {/* Barre de recherche avec fond gris et texte bleu transparent */}
        <div className="mb-4">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-blue-600/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher des employés"
              value={searchTerm}
              onChange={handleSearchChange}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-100 placeholder-blue-600/70 text-blue-600/70 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white focus:text-gray-900"
            />
          </div>
        </div>

        {/* Boutons de filtres avec fond gris */}
        <div className="flex gap-3 mb-6">
          {/* Bouton Unité */}
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-200 text-sm">
            Unité
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Bouton Rôle */}
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-200 text-sm">
            Rôle
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Bouton Statut */}
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors duration-200 text-sm">
            Statut
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Unité
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Rôle
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Dernière activité
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-base font-medium text-gray-900">
                      {employee.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-blue-600/70">
                      {employee.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-blue-600/70">
                      {employee.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-blue-600/70">
                      {employee.role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-gray-100 text-gray-700">
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base text-blue-600/70">
                      {employee.lastActivity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-base font-medium">
                      <button
                        onClick={() => handleEdit(employee.id)}
                        className="text-blue-600 hover:text-blue-900 border border-blue-600 hover:bg-blue-600 hover:text-white px-4 py-2 rounded text-sm transition-colors duration-200"
                      >
                        Modifier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Boutons d'action - Descendus sous le tableau */}
        <div className="flex gap-4">
          <button
            onClick={handleAddEmployee}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Ajouter un employé
          </button>
          
          <button
            onClick={handleImportCSV}
            className="text-gray-700 hover:text-gray-900 border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            Importer des employés (CSV)
          </button>
        </div>
      </div>
    </div>
  );
};
