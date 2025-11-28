'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Home,
  DollarSign,
  Calendar,
  Clock,
  CreditCard,
  History,
  Bell,
  Settings,
  CheckCircle,
  AlertCircle,
  Wallet,
  Building2,
  MapPin,
  Phone,
  Mail,
  BarChart2,
  FileText,
  User
} from 'lucide-react';

// Types
interface AccountInfo {
  balance: number;
  rentAmount: number;
  nextPaymentDate: string;
  nextPaymentAmount: number;
  status: 'ok' | 'warning' | 'late';
  daysUntilDue: number;
}

interface UnitInfo {
  name: string;
  type: string;
  property: string;
  address: string;
  city: string;
  startDate: string;
  rentAmount: number;
  paymentMode: string;
}

interface Payment {
  id: string;
  date: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: 'mobile_money' | 'orange_money';
  transactionId: string;
  receiptUrl?: string;
}

interface Notification {
  id: string;
  type: 'reminder' | 'payment' | 'info';
  message: string;
  date: string;
  read: boolean;
}

export default function LocataireDashboard() {
  const [accountInfo, setAccountInfo] = useState<AccountInfo>({
    balance: 75000,
    rentAmount: 45000,
    nextPaymentDate: '2026-01-15',
    nextPaymentAmount: 45000,
    status: 'ok',
    daysUntilDue: 87
  });

  const [unitInfo] = useState<UnitInfo>({
    name: 'Studio A3',
    type: 'Studio',
    property: 'Immeuble Centre',
    address: 'Rue des Lilas, Bastos',
    city: 'Yaoundé',
    startDate: '2020-04-29',
    rentAmount: 45000,
    paymentMode: 'Loyer + Eau'
  });

  const [payments, setPayments] = useState<Payment[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'mobile_money' | 'orange_money'>('mobile_money');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Simulation des données
  useEffect(() => {
    const mockPayments: Payment[] = [
      {
        id: '1',
        date: '2025-10-15',
        amount: 45000,
        status: 'completed',
        method: 'mobile_money',
        transactionId: 'MM-2025-001234',
        receiptUrl: '#'
      },
      {
        id: '2',
        date: '2025-07-15',
        amount: 45000,
        status: 'completed',
        method: 'orange_money',
        transactionId: 'OM-2025-001123',
        receiptUrl: '#'
      },
      {
        id: '3',
        date: '2025-04-15',
        amount: 45000,
        status: 'completed',
        method: 'mobile_money',
        transactionId: 'MM-2025-000987',
        receiptUrl: '#'
      }
    ];

    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'reminder',
        message: 'Votre prochain loyer est dû dans 15 jours (15 Janvier 2026)',
        date: '2025-12-31',
        read: false
      },
      {
        id: '2',
        type: 'payment',
        message: 'Paiement de 45 000 FCFA reçu et confirmé',
        date: '2025-10-15',
        read: true
      },
      {
        id: '3',
        type: 'info',
        message: 'Date de début de contrat',
        date: '2023-08-03',
        read: true
      },
      {
        id: '4',
        type: 'info',
        message: 'Nombre de mois soldé(08)',
        date: '',
        read: true
      },
      {
        id: '5',
        type: 'info',
        message: 'Nombre de temps(3ans)',
        date: '2023-08-03',
        read: true
      }
    ];

    setPayments(mockPayments);
    setNotifications(mockNotifications);
  }, []);

  // Format montant
  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);

  // Format date
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(d);
  };

  // Statut paiement
  const getStatusInfo = () => {
    const { status, daysUntilDue } = accountInfo;

    if (status === 'ok' && daysUntilDue > 15) {
      return {
        bgColor: 'bg-green-50',
        textColor: 'text-green-700',
        borderColor: 'border-green-400',
        icon: <CheckCircle className="h-5 w-5" />,
        message: '✅ Vous êtes à jour',
        detail: `Prochain paiement dans ${daysUntilDue} jours`
      };
    } else if (status === 'warning' || daysUntilDue <= 15) {
      return {
        bgColor: 'bg-yellow-50',
        textColor: 'text-yellow-700',
        borderColor: 'border-yellow-400',
        icon: <AlertCircle className="h-5 w-5" />,
        message: '⚠️ Échéance proche',
        detail: `Paiement dû dans ${daysUntilDue} jours`
      };
    } else {
      return {
        bgColor: 'bg-red-50',
        textColor: 'text-red-700',
        borderColor: 'border-red-400',
        icon: <AlertCircle className="h-5 w-5" />,
        message: '🔴 Paiement en retard',
        detail: `Retard de ${Math.abs(daysUntilDue)} jours`
      };
    }
  };

  const statusInfo = getStatusInfo();

  // Validation du paiement
  const handlePayment = () => {
    const amount = parseInt(customAmount || String(accountInfo.nextPaymentAmount), 10);
    const newPayment: Payment = {
      id: String(Date.now()),
      date: new Date().toISOString().slice(0, 10),
      amount,
      status: 'completed',
      method: selectedMethod,
      transactionId: `${selectedMethod === 'mobile_money' ? 'MM' : 'OM'}-${Date.now()}`,
      receiptUrl: '#'
    };

    setPayments(prev => [newPayment, ...prev]);
    setAccountInfo(prev => ({
      ...prev,
      balance: prev.balance - amount
    }));

    setPaymentSuccess(true);

    setTimeout(() => {
      setPaymentSuccess(false);
      setShowPaymentModal(false);
      setCustomAmount('');
      setSelectedMethod('mobile_money');
    }, 1400);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-4 hidden md:flex flex-col">
        <div className="flex items-center space-x-2 mb-8">
          <Building2 className="h-8 w-8 text-purple-600" />
          <span className="text-xl font-bold text-gray-900">IMMOGEST</span>
        </div>

        <nav className="flex flex-col space-y-2">
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-purple-50 text-purple-700 font-medium">
            <Home className="h-5 w-5" />
            <span>Tableau de bord</span>
          </button>
          <Link href="/Locataires/Paiement" className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
            <CreditCard className="h-5 w-5" />
            <span>Paiements</span>
          </Link>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
            <FileText className="h-5 w-5" />
            <span>Historique</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
            <BarChart2 className="h-5 w-5" />
            <span>Statistiques</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
            <User className="h-5 w-5" />
            <span>Profil</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-gray-700">
            <Settings className="h-5 w-5" />
            <span>Paramètres</span>
          </button>
        </nav>
      </aside>

      {/* Contenu */}
      <div className="flex-1 flex flex-col">

        <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Tableau de bord locataire</h1>

          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell className="h-5 w-5" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              )}
            </button>

            <button
              onClick={() => setShowPaymentModal(true)}
              className="bg-purple-600 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              💳 Payer
            </button>

            <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-medium">
              JD
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="p-6 max-w-6xl mx-auto w-full">

          {/* ======================= */}
          {/* 📌 STATISTIQUES GLOBALES */}
          {/* ======================= */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">

            {/* Solde */}
            <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-blue-700 mb-1">Solde du compte</p>
              <p className="text-2xl font-bold text-blue-800">{formatAmount(accountInfo.balance)}</p>
            </div>

            {/* Prochain paiement */}
            <div className="bg-purple-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-purple-700 mb-1">Prochain paiement</p>
              <p className="text-2xl font-bold text-purple-800">{formatDate(accountInfo.nextPaymentDate)}</p>
            </div>

            {/* Montant dû */}
            <div className="bg-orange-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-orange-700 mb-1">Montant dû</p>
              <p className="text-2xl font-bold text-orange-800">{formatAmount(accountInfo.nextPaymentAmount)}</p>
            </div>

            {/* ➕ Mois soldés */}
            <div className="bg-green-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-green-700 mb-1">Mois soldés</p>
              <p className="text-2xl font-bold text-green-800">6 mois</p>
            </div>

            {/* ➕ Durée totale */}
            <div className="bg-indigo-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-indigo-700 mb-1">Durée</p>
              <p className="text-2xl font-bold text-indigo-800">3 ans</p>
            </div>

            {/* ➕ Date début contrat */}
            <div className="bg-teal-50 p-4 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-teal-700 mb-1">Début du contrat</p>
              <p className="text-2xl font-bold text-teal-800">{formatDate('2020-04-29')}</p>
            </div>

          </div>

          {/* LOCAL */}
          <div className="bg-white rounded-lg shadow mb-8 overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6 text-white">
              <div className="flex items-center space-x-2 mb-2">
                <Home className="h-6 w-6" />
                <h2 className="text-xl font-bold">🏠 MON LOCAL</h2>
              </div>
              <p className="text-lg font-semibold">{unitInfo.name} - {unitInfo.property}</p>
              <p className="text-sm opacity-90 mt-1">{unitInfo.address}, {unitInfo.city}</p>
            </div>

            <div className="p-6">
              <div className={`mt-2 p-4 rounded-lg border-l-4 ${statusInfo.bgColor} ${statusInfo.borderColor}`}>
                <div className="flex items-center space-x-3">
                  <div className={statusInfo.textColor}>{statusInfo.icon}</div>
                  <div>
                    <p className={`font-bold ${statusInfo.textColor}`}>{statusInfo.message}</p>
                    <p className={`text-sm ${statusInfo.textColor}`}>{statusInfo.detail}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PAIEMENTS */}
          <div className="bg-white rounded-lg shadow mb-8">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Derniers Paiements</h2>
              <button className="text-sm text-blue-600 hover:text-blue-800">Voir tout →</button>
            </div>
            <div className="divide-y divide-gray-200">
              {payments.map(payment => (
                <div key={payment.id} className="p-6 hover:bg-gray-50 flex justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{formatAmount(payment.amount)}</p>
                    <p className="text-sm text-gray-600">{formatDate(payment.date)}</p>
                  </div>
                  <span className="text-xs text-gray-500">{payment.transactionId}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* MODAL PAIEMENT */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            {!paymentSuccess ? (
              <>
                <h2 className="text-lg font-bold mb-4">Effectuer un paiement</h2>

                <label className="block mb-2 font-medium">Montant</label>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg mb-4"
                  placeholder={`${accountInfo.nextPaymentAmount}`}
                />

                <label className="block mb-2 font-medium">Mode de paiement</label>
                <div className="flex space-x-4 mb-4">
                  <button
                    onClick={() => setSelectedMethod('mobile_money')}
                    className={`flex-1 p-3 border rounded-lg ${
                      selectedMethod === 'mobile_money' ? 'border-purple-600 bg-purple-50' : 'border-gray-300'
                    }`}
                    type="button"
                  >
                    <img src="/MTN.png" alt="Mobile Money" className="h-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">Mobile Money</span>
                  </button>

                  <button
                    onClick={() => setSelectedMethod('orange_money')}
                    className={`flex-1 p-3 border rounded-lg ${
                      selectedMethod === 'orange_money' ? 'border-purple-600 bg-purple-50' : 'border-gray-300'
                    }`}
                    type="button"
                  >
                    <img src="/Orange.png" alt="Orange Money" className="h-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">Orange Money</span>
                  </button>
                </div>

                <label className="block mb-2 font-medium">Numéro de téléphone (optionnel)</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg mb-4" placeholder="Ex : 6XXXXXXXX" />

                <label className="block mb-2 font-medium">Code secret</label>
                <input type="text" className="w-full px-3 py-2 border rounded-lg mb-4" placeholder="Ex : XXXXX" />

                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowPaymentModal(false);
                      setCustomAmount('');
                      setSelectedMethod('mobile_money');
                    }}
                    className="px-4 py-2 border rounded-lg"
                    type="button"
                  >
                    Annuler
                  </button>

                  <button
                    onClick={handlePayment}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    type="button"
                  >
                    Valider
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <p className="text-lg font-semibold">Paiement effectué avec succès !</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
