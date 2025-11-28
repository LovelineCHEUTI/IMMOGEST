'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Building2,
  Home,
  Users,
  DollarSign,
  AlertCircle,
  HandCoins,
  LayoutDashboard,
  FileText,
  BarChart3,
  MapPin,
  Bell,
  Settings,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';

// --- Types ---
interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  totalUnits: number;
  occupiedUnits: number;
  statusCounts: {
    ok: number;
    warning: number;
    late: number;
    vacant: number;
  };
  nextPaymentDate: string;
  expectedAmount: number;
  paymentMode: string;
}

interface Stats {
  totalProperties: number;
  totalUnits: number;
  activeTenants: number;
  quarterlyCommission: number;
}

// --- Données graphiques ---
const graphData = [
  { mois: 'Jan', commissions: 200000 },
  { mois: 'Fév', commissions: 300000 },
  { mois: 'Mars', commissions: 280000 },
  { mois: 'Avr', commissions: 350000 },
  { mois: 'Mai', commissions: 400000 },
  { mois: 'Juin', commissions: 370000 },
];

export default function GestionnaireBoard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalProperties: 12,
    totalUnits: 156,
    activeTenants: 142,
    quarterlyCommission: 330000,
  });

  useEffect(() => {
    const mockProperties: Property[] = [
      {
        id: '1',
        name: 'Immeuble Centre',
        address: 'Rue des Lilas, Bastos',
        city: 'Yaoundé',
        totalUnits: 24,
        occupiedUnits: 23,
        statusCounts: { ok: 20, warning: 3, late: 1, vacant: 0 },
        nextPaymentDate: '2026-01-15',
        expectedAmount: 540000,
        paymentMode: 'Mixte',
      },
      {
        id: '2',
        name: 'Résidence Les Palmiers',
        address: 'Avenue du Président, Akwa',
        city: 'Douala',
        totalUnits: 18,
        occupiedUnits: 17,
        statusCounts: { ok: 15, warning: 2, late: 1, vacant: 1 },
        nextPaymentDate: '2026-01-20',
        expectedAmount: 450000,
        paymentMode: 'Loyer + Eau',
      },
      {
        id: '3',
        name: 'Complexe Étoile',
        address: 'Quartier Ngousso',
        city: 'Yaoundé',
        totalUnits: 32,
        occupiedUnits: 30,
        statusCounts: { ok: 28, warning: 1, late: 1, vacant: 2 },
        nextPaymentDate: '2026-01-10',
        expectedAmount: 720000,
        paymentMode: 'Loyer simple',
      },
    ];

    setProperties(mockProperties);
  }, []);

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF' }).format(amount);

  const formatDate = (dateString: string) =>
    new Intl.DateTimeFormat('fr-FR', { year: 'numeric', month: 'long', day: '2-digit' }).format(
      new Date(dateString)
    );

  // Calcul des pourcentages pour chaque statut
  const getStatusPercentage = (count: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((count / total) * 100);
  };

  // Propriétés triées par montant attendu
  const topProperties = [...properties].sort((a, b) => b.expectedAmount - a.expectedAmount);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar gauche */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col py-6">
        <div className="flex items-center justify-center mb-10">
          <Building2 className="h-8 w-8 text-blue-600 mr-2" />
          <h1 className="text-xl font-bold text-gray-800">IMMOGEST</h1>
        </div>
        <nav className="space-y-4 px-6">
          <Link href="/" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <LayoutDashboard /> <span>Tableau de bord</span>
          </Link>
          <Link href="/Locaux" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <Home /> <span>Locaux</span>
          </Link>
          <Link href="/Locataire" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <Users /> <span>Locataires</span>
          </Link>
          <Link href="/Contrat" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <FileText /> <span>Contrats</span>
          </Link>
          <Link href="/Commissions" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <DollarSign /> <span>Commissions</span>
          </Link>
          <Link href="/Parametres" className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded">
            <Settings /> <span>Paramètres</span>
          </Link>
        </nav>
      </aside>

      {/* Contenu principal */}
      <div className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Tableau de bord</h2>
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                GM
              </div>
              <span className="text-sm font-medium text-gray-700">Gestionnaire</span>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Cartes de statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard label="Locaux Gérés" value={stats.totalProperties} icon={<Building2 className="h-6 w-6 text-blue-600" />} bgColor="bg-blue-100" />
            <StatCard label="Locaux (unités)" value={stats.totalUnits} icon={<Home className="h-6 w-6 text-green-600" />} bgColor="bg-green-100" />
            <StatCard label="Locataires Actifs" value={stats.activeTenants} icon={<Users className="h-6 w-6 text-purple-600" />} bgColor="bg-purple-100" />
            <StatCard label="Commissions Trimestre" value={formatAmount(stats.quarterlyCommission)} icon={<DollarSign className="h-6 w-6 text-yellow-600" />} bgColor="bg-yellow-100" />
          </div>

          {/* Graphique commissions */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Évolution des commissions
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="mois" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="commissions" stroke="#2563eb" strokeWidth={3} dot={{ r: 5, fill: '#2563eb' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Graphique paiements par immeuble */}
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              Paiements reçus par immeuble
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={properties} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => formatAmount(value)} />
                <Legend />
                <Bar dataKey="expectedAmount" fill="#10b981" name="Montant reçu" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top propriétés rentables */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {topProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow p-6">
                <h4 className="font-bold text-gray-800 mb-2">{property.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{property.address}, {property.city}</p>
                <p className="text-sm text-gray-700 font-semibold">Montant attendu : {formatAmount(property.expectedAmount)}</p>
              </div>
            ))}
          </div>

          {/* Liste des propriétés avec boutons et pourcentages */}
          <div className="space-y-4">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="h-5 w-5 text-gray-400" />
                        <h3 className="text-lg font-bold text-gray-900">{property.name}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{property.address}, {property.city}</p>
                    </div>
                  </div>

                 {/* Boutons de statut avec nombre de jours */}
<div className="flex space-x-4 mt-4">
  <div className="flex flex-col items-center">
    <button className="px-6 py-3 text-base font-medium text-white bg-green-600 rounded-lg hover:bg-green-700">
      À jour
    </button>
    <span className="mt-1 text-sm font-semibold text-gray-700">
      {property.statusCounts.ok} jours
    </span>
  </div>
  <div className="flex flex-col items-center">
    <button className="px-6 py-3 text-base font-medium text-white bg-yellow-500 rounded-lg hover:bg-yellow-600">
      Échéance proche
    </button>
    <span className="mt-1 text-sm font-semibold text-gray-700">
      {property.statusCounts.warning} jours
    </span>
  </div>
  <div className="flex flex-col items-center">
    <button className="px-6 py-3 text-base font-medium text-white bg-red-600 rounded-lg hover:bg-red-700">
      En retard
    </button>
    <span className="mt-1 text-sm font-semibold text-gray-700">
      {property.statusCounts.late} jours
    </span>
  </div>
  {property.statusCounts.vacant > 0 && (
    <div className="flex flex-col items-center">
      <button className="px-6 py-3 text-base font-medium text-white bg-gray-600 rounded-lg hover:bg-gray-700">
        Vacants
      </button>
      <span className="mt-1 text-sm font-semibold text-gray-700">
        {property.statusCounts.vacant} jours
      </span>
    </div>
  )}
</div>

                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

// --- Composants utilitaires ---
function StatCard({ label, value, icon, bgColor }: { label: string; value: string | number; icon: JSX.Element; bgColor: string }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`h-12 w-12 ${bgColor} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
