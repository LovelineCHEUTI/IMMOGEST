'use client';

import { useState, useEffect } from 'react';
import {
  Building2,
  Home,
  DollarSign,
  TrendingUp,
  Calendar,
  Eye,
  EyeOff,
  Bell,
  Settings,
  User,
  BarChart3,
  MapPin,
  ChevronRight,
  Filter,
  FileText,
  Clock,
  Download,
  TrendingDown
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// Types
interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  totalUnits: number;
  occupiedUnits: number;
  vacantUnits: number;
  monthlyRevenue: number;
  quarterlyRevenue: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  statusCounts: {
    ok: number;
    warning: number;
    late: number;
  };
}

interface Payment {
  id: string;
  date: string;
  unitName: string;
  propertyName: string;
  tenantName: string;
  amount: number;
  status: 'received' | 'pending';
  transactionId: string;
  originalAmount: number;
  commission: number;
}

interface Stats {
  totalProperties: number;
  totalUnits: number;
  activeTenants: number;
  quarterlyRevenue: number;
  nextPaymentAmount: number;
  nextPaymentDate: string;
}

export default function BailleurDashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [recentPayments, setRecentPayments] = useState<Payment[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalProperties: 3,
    totalUnits: 24,
    activeTenants: 22,
    quarterlyRevenue: 2970000,
    nextPaymentAmount: 450000,
    nextPaymentDate: '2026-01-15'
  });
  const [showRevenue, setShowRevenue] = useState(true);

  useEffect(() => {
    const mockProperties: Property[] = [
      {
        id: '1',
        name: 'Immeuble Centre',
        address: 'Rue des Lilas, Bastos',
        city: 'Yaoundé',
        totalUnits: 12,
        occupiedUnits: 11,
        vacantUnits: 1,
        monthlyRevenue: 990000,
        quarterlyRevenue: 2970000,
        nextPaymentDate: '2026-01-15',
        nextPaymentAmount: 450000,
        statusCounts: { ok: 9, warning: 1, late: 1 }
      },
      {
        id: '2',
        name: 'Résidence Étoile',
        address: 'Avenue du Président',
        city: 'Douala',
        totalUnits: 8,
        occupiedUnits: 7,
        vacantUnits: 1,
        monthlyRevenue: 630000,
        quarterlyRevenue: 1890000,
        nextPaymentDate: '2026-01-20',
        nextPaymentAmount: 315000,
        statusCounts: { ok: 6, warning: 1, late: 0 }
      },
      {
        id: '3',
        name: 'Studio Moderne',
        address: 'Quartier Ngousso',
        city: 'Yaoundé',
        totalUnits: 4,
        occupiedUnits: 4,
        vacantUnits: 0,
        monthlyRevenue: 360000,
        quarterlyRevenue: 1080000,
        nextPaymentDate: '2026-01-10',
        nextPaymentAmount: 180000,
        statusCounts: { ok: 4, warning: 0, late: 0 }
      }
    ];

    const mockPayments: Payment[] = [
      {
        id: '1',
        date: '2025-10-15',
        unitName: 'Studio A3',
        propertyName: 'Immeuble Centre',
        tenantName: 'Jean Dupont',
        amount: 40500,
        status: 'received',
        transactionId: 'TRX-2025-001234',
        originalAmount: 45000,
        commission: 4500
      }
    ];

    setProperties(mockProperties);
    setRecentPayments(mockPayments);
  }, []);

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);

  const totalOkUnits = properties.reduce((sum, p) => sum + p.statusCounts.ok, 0);
  const totalWarningUnits = properties.reduce((sum, p) => sum + p.statusCounts.warning, 0);
  const totalLateUnits = properties.reduce((sum, p) => sum + p.statusCounts.late, 0);

  const pendingAmount = recentPayments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const quarterlyPayments = [
    { name: '1er Trimestre', value: 850000, date: '31 Mars 2025' },
    { name: '2e Trimestre', value: 920000, date: '30 Juin 2025' },
    { name: '3e Trimestre', value: 780000, date: '30 Septembre 2025' },
    { name: '4e Trimestre', value: 1100000, date: '31 Décembre 2025' }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  const renderDateLabel = (entry: any) => `${entry.date}`;

  // --- NOUVEAU : Top Immeuble ---
  const topProperty =
    properties.length > 0
      ? properties.reduce((prev, current) =>
          prev.quarterlyRevenue > current.quarterlyRevenue ? prev : current
        )
      : null;

  // --- NOUVEAU : Immeubles triés pour le diagramme horizontal ---
  const sortedProperties = [...properties].sort(
    (a, b) => b.quarterlyRevenue - a.quarterlyRevenue
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
        <div className="flex items-center mb-8">
          <Building2 className="h-8 w-8 text-blue-600" />
          <span className="ml-2 text-xl font-bold">IMMOGEST</span>
        </div>

        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-medium">
            <Home className="h-5 w-5" />
            <span>Tableau de bord</span>
          </a>

          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <Building2 className="h-5 w-5" />
            <span>Mes biens</span>
          </a>

          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <User className="h-5 w-5" />
            <span>Locataires</span>
          </a>

          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <FileText className="h-5 w-5" />
            <span>Contrats</span>
          </a>

          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <BarChart3 className="h-5 w-5" />
            <span>Statistiques</span>
          </a>

          <a href="#" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100">
            <Settings className="h-5 w-5" />
            <span>Paramètres</span>
          </a>
        </nav>

        <div className="mt-8 flex items-center space-x-3 bg-blue-50 p-3 rounded-lg">
          <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center text-white font-medium">
            BA
          </div>
          <div>
            <p className="text-sm font-bold">Bailleur</p>
            <p className="text-xs text-gray-500">Compte personnel</p>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1">

        {/* HEADER */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tableau de Bord Bailleur</h1>
            <p className="text-gray-600 text-sm">Vue d'ensemble de vos propriétés et revenus</p>
          </div>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* PALETTE PROCHAIN VERSEMENT */}
        <div className="px-6 py-4">
          <div className="bg-blue-50 p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <p className="text-sm text-blue-700 font-semibold">Prochain versement attendu</p>
              <p className="text-xl font-bold text-blue-900">
                {formatAmount(stats.nextPaymentAmount)} le {stats.nextPaymentDate}
              </p>
            </div>
            <DollarSign className="h-10 w-10 text-blue-600" />
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 p-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-600">Mes Locaux</p>
                <p className="text-3xl font-bold">{stats.totalProperties}</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-600">Total unités</p>
                <p className="text-3xl font-bold">{stats.totalUnits}</p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Home className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-gray-600">Locataires actifs</p>
                <p className="text-3xl font-bold">{stats.activeTenants}</p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <User className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow p-6">
            <div className="flex justify-between">
              <div>
                <p className="text-sm opacity-80">Revenus Trimestriels</p>
                <div className="flex items-center mt-1">
                  {showRevenue ? (
                    <p className="text-2xl font-bold">{formatAmount(stats.quarterlyRevenue)}</p>
                  ) : (
                    <p className="text-2xl font-bold">••••••</p>
                  )}
                  <button
                    onClick={() => setShowRevenue(!showRevenue)}
                    className="ml-2 p-1 hover:bg-white/20 rounded"
                  >
                    {showRevenue ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <DollarSign className="h-12 w-12 opacity-75" />
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg shadow p-6">
            <div className="flex justify-between">
              <div>
                <p className="text-sm font-semibold text-yellow-700">Montant en attente</p>
                <p className="text-3xl font-bold text-yellow-900">
                  {formatAmount(pendingAmount)}
                </p>
              </div>
              <div className="h-12 w-12 bg-yellow-200 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-800" />
              </div>
            </div>
          </div>
        </div>

        {/* ÉTAT RAPIDE */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-6 pb-6">
          <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
            <div className="h-3 w-3 bg-green-500 rounded-full"></div>
            <div>
              <p className="text-2xl font-bold text-green-700">{totalOkUnits}</p>
              <p className="text-sm text-green-600">À jour</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
            <div className="h-3 w-3 bg-yellow-500 rounded-full"></div>
            <div>
              <p className="text-2xl font-bold text-yellow-700">{totalWarningUnits}</p>
              <p className="text-sm text-yellow-600">Échéance proche</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
            <div className="h-3 w-3 bg-red-500 rounded-full"></div>
            <div>
              <p className="text-2xl font-bold text-red-700">{totalLateUnits}</p>
              <p className="text-sm text-red-600">En retard</p>
            </div>
          </div>
        </div>

        {/* TOP IMMEUBLE */}
        {topProperty && (
          <div className="px-6 pb-6">
            <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-gray-600">Immeuble le plus rentable</p>
                <p className="text-xl font-bold">{topProperty.name}</p>
                <p className="text-sm text-gray-500">
                  Revenu trimestriel : {formatAmount(topProperty.quarterlyRevenue)}
                </p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-600" />
            </div>
          </div>
        )}

        {/* DIAGRAMME CIRCULAIRE ORIGINAL */}
        <div className="px-6 pb-10">
          <div className="bg-white p-6 rounded-lg shadow">

            <h2 className="text-xl font-bold mb-4">Diagramme des Versements (Par Trimestre)</h2>

            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={quarterlyPayments}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={renderDateLabel}
                  >
                    {quarterlyPayments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* TABLEAU FINANCIER */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Résumé Financier</h3>

              <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-gray-100 text-left">
                  <tr>
                    <th className="p-3 border-b">Catégorie</th>
                    <th className="p-3 border-b">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border-b">Actifs</td>
                    <td className="p-3 border-b text-green-600 font-bold">
                      {formatAmount(stats.quarterlyRevenue)}
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border-b">Passifs</td>
                    <td className="p-3 border-b text-red-600 font-bold">
                      {formatAmount(pendingAmount)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* NOUVEAU : DIAGRAMME BARRES TOP IMMEUBLES */}
        <div className="px-6 pb-10">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Classement des Immeubles par Rentabilité</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sortedProperties}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                >
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip formatter={(value: number) => formatAmount(value)} />
                  <Bar dataKey="quarterlyRevenue" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
