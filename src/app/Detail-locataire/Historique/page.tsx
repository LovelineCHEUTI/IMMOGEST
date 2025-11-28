'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, Calendar, DollarSign, Download, Search, 
  CheckCircle, AlertCircle, Clock, TrendingUp, FileText, Printer 
} from 'lucide-react';

export default function HistoriquePaiementsLocataire() {
  const [filterYear, setFilterYear] = useState('tous');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');

  const locataire = {
    nom: 'Jean Dupont',
    photo: 'https://ui-avatars.com/api/?name=Jean+Dupont&background=4F46E5&color=fff&size=100',
    telephone: '+237 690 123 456',
    bien: 'Appartement A1 - Rue des Lilas, Bastos',
    contratDebut: '2024-01-15'
  };

  const paiements = [
    { id: 1, date: '2024-01-10', mois: 'Janvier', type: 'Loyer', montant: 150000, modePaiement: 'Espèces', reference: 'REF001', statut: 'payé', retard: 0, recu: true },
    { id: 2, date: '2024-02-12', mois: 'Février', type: 'Loyer', montant: 150000, modePaiement: 'Mobile Money', reference: 'REF002', statut: 'en_retard', retard: 5, recu: true },
    { id: 3, date: '2024-03-05', mois: 'Mars', type: 'Loyer', montant: 150000, modePaiement: 'Chèque', reference: 'REF003', statut: 'payé', retard: 0, recu: true },
    { id: 4, date: '2024-04-15', mois: 'Avril', type: 'Loyer', montant: 150000, modePaiement: 'Espèces', reference: 'REF004', statut: 'en_attente', retard: 0, recu: false },
    { id: 5, date: '2024-05-10', mois: 'Mai', type: 'Charges', montant: 50000, modePaiement: 'Espèces', reference: 'REF005', statut: 'partiel', retard: 0, recu: true },
    { id: 6, date: '2024-06-08', mois: 'Juin', type: 'Loyer', montant: 150000, modePaiement: 'Mobile Money', reference: 'REF006', statut: 'payé', retard: 0, recu: true },
    { id: 7, date: '2024-07-09', mois: 'Juillet', type: 'Loyer', montant: 150000, modePaiement: 'Espèces', reference: 'REF007', statut: 'en_retard', retard: 3, recu: true },
  ];

  const formatMontant = montant =>
    new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';

  const formatDate = date =>
    new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });

  const getStatutBadge = statut => {
    const styles = {
      payé: 'bg-green-100 text-green-800',
      en_attente: 'bg-yellow-100 text-yellow-800',
      en_retard: 'bg-red-100 text-red-800',
      partiel: 'bg-orange-100 text-orange-800'
    };

    const icons = {
      payé: <CheckCircle size={14} />,
      en_attente: <Clock size={14} />,
      en_retard: <AlertCircle size={14} />,
      partiel: <AlertCircle size={14} />
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[statut]}`}>
        {icons[statut]}
        {statut.charAt(0).toUpperCase() + statut.slice(1).replace('_', ' ')}
      </span>
    );
  };

  const getYears = () => {
    if (!paiements || paiements.length === 0) return [];
    const years = [...new Set(paiements.map(p => new Date(p.date).getFullYear()))];
    return years.sort((a, b) => b - a);
  };

  const filteredPaiements = paiements.filter(p => {
    const matchYear =
      filterYear === 'tous' || new Date(p.date).getFullYear().toString() === filterYear;
    const matchStatut =
      filterStatut === 'tous' || p.statut === filterStatut;
    const lowerSearch = searchTerm.toLowerCase();
    const matchSearch =
      p.mois.toLowerCase().includes(lowerSearch) ||
      p.reference.toLowerCase().includes(lowerSearch) ||
      p.modePaiement.toLowerCase().includes(lowerSearch);
    return matchYear && matchStatut && matchSearch;
  });

  const paiementsPayes = paiements.filter(p => p.statut === 'payé');
  const stats = {
    totalPaye: paiementsPayes.reduce((sum, p) => sum + p.montant, 0),
    nombrePaiements: paiementsPayes.length,
    retards: paiementsPayes.filter(p => p.retard > 0).length,
    moyenneMensuelle:
      paiementsPayes.filter(p => p.type === 'Loyer').reduce((sum, p, _, arr) => sum + p.montant / arr.length, 0)
  };

  const tauxPonctualite =
    stats.nombrePaiements > 0
      ? ((stats.nombrePaiements - stats.retards) / stats.nombrePaiements * 100).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <Link
  href="/Locataire"
  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
>
  <ArrowLeft size={20} />
  <span>Retour à la liste des locataires</span>
</Link>

          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src={locataire.photo}
                alt={locataire.nom}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">Historique des Paiements</h1>
                <p className="text-gray-600">{locataire.nom}</p>
                <p className="text-sm text-gray-500">{locataire.bien}</p>
              </div>
            </div>

            <button
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
              onClick={() => alert('Export PDF en cours...')}
            >
              <Download size={18} />
              Exporter en PDF
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Payé</span>
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-green-600">{formatMontant(stats.totalPaye)}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.nombrePaiements} paiements</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Moyenne Mensuelle</span>
              <DollarSign className="text-blue-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-blue-600">{formatMontant(stats.moyenneMensuelle)}</p>
            <p className="text-xs text-gray-500 mt-1">Par mois</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Taux de Ponctualité</span>
              <CheckCircle className="text-green-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-green-600">{tauxPonctualite}%</p>
            <p className="text-xs text-gray-500 mt-1">{stats.nombrePaiements - stats.retards} paiements à temps</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Retards</span>
              {stats.retards > 0 ? (
                <AlertCircle className="text-orange-600" size={20} />
              ) : (
                <CheckCircle className="text-green-600" size={20} />
              )}
            </div>
            <p className={`text-2xl font-bold ${stats.retards > 0 ? 'text-orange-600' : 'text-green-600'}`}>
              {stats.retards}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {stats.retards > 0 ? 'Paiements en retard' : 'Aucun retard'}
            </p>
          </div>
        </div>

        {/* Barre de filtres */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Rechercher un paiement..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
              >
                <option value="tous">Toutes années</option>
                {getYears().map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>

              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterStatut}
                onChange={(e) => setFilterStatut(e.target.value)}
              >
                <option value="tous">Tous statuts</option>
                <option value="payé">Payé</option>
                <option value="en_attente">En attente</option>
                <option value="en_retard">En retard</option>
                <option value="partiel">Partiel</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tableau des paiements */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Période</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mode</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Référence</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPaiements.map((paiement) => (
                  <tr key={paiement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">{formatDate(paiement.date)}</span>
                      </div>
                      {paiement.retard > 0 && (
                        <span className="text-xs text-orange-600">+{paiement.retard}j retard</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{paiement.mois}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-700">{paiement.type}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-gray-900">{formatMontant(paiement.montant)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">{paiement.modePaiement}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs text-gray-500 font-mono">{paiement.reference}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatutBadge(paiement.statut)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {paiement.recu && (
                          <button 
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            title="Imprimer reçu"
                          >
                            <Printer size={18} />
                          </button>
                        )}
                        <button 
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded"
                          title="Voir détails"
                        >
                          <FileText size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPaiements.length === 0 && (
            <div className="text-center py-12">
              <DollarSign size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">Aucun paiement trouvé</p>
              <p className="text-gray-400 text-sm">Essayez de modifier vos filtres</p>
            </div>
          )}
        </div>

        {/* Graphique de tendance */}
        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <h3 className="text-xl font-bold mb-4">Résumé des Paiements</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-600" size={24} />
                <span className="font-semibold text-gray-900">Locataire fiable</span>
              </div>
              <span className="text-sm text-gray-600">Taux de ponctualité: {tauxPonctualite}%</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Calendar className="text-blue-600" size={24} />
                <span className="font-semibold text-gray-900">Ancienneté</span>
              </div>
              <span className="text-sm text-gray-600">Locataire depuis {formatDate(locataire.contratDebut)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
