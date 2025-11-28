'use client';

import React, { useState } from 'react';
import { Search, Plus, Calendar, CheckCircle, AlertCircle, Download } from 'lucide-react';

export default function PaiementsLocataires() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('tous');
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [paiements, setPaiements] = useState([
    { id: 1, locataire: 'Anaba francis', bien: 'Appartement A1 - Rue des Lilas', montant: 450000, dateEcheance: '2025-10-01', datePaiement: '2025-09-28', statut: 'payé', modePaiement: 'Orange Money' },
    { id: 2, locataire: 'Marie Kamga', bien: 'Studio B3 - Avenue Kennedy', montant: 300000, dateEcheance: '2025-10-01', datePaiement: '2025-10-01', statut: 'payé', modePaiement: 'Mobile Money' },
    { id: 3, locataire: 'Paul Mbida', bien: 'Villa C5 - Bonapriso', montant: 850000, dateEcheance: '2025-10-05', datePaiement: null, statut: 'en_attente', modePaiement: null },
    { id: 4, locataire: 'Sophie Nguema', bien: 'Appartement D2 - Akwa', montant: 520000, dateEcheance: '2025-09-25', datePaiement: null, statut: 'en_retard', modePaiement: null },
    { id: 5, locataire: 'Thomas Biya', bien: 'Bureau E1 - Bonanjo', montant: 680000, dateEcheance: '2025-10-10', datePaiement: null, statut: 'en_attente', modePaiement: null }
  ]);

  const [newPayment, setNewPayment] = useState({
    locataireId: '',
    montant: '',
    datePaiement: '',
    modePaiement: 'Mobile Money'
  });

  const locataires = [
    { id: 1, nom: 'Jean Dupont', bien: 'Appartement A1', loyerMensuel: 450000 },
    { id: 2, nom: 'Marie Kamga', bien: 'Studio B3', loyerMensuel: 300000 },
    { id: 3, nom: 'Paul Mbida', bien: 'Appartement C5', loyerMensuel: 850000 },
    { id: 4, nom: 'Sophie Nguema', bien: 'Appartement D2', loyerMensuel: 520000 },
   
  ];

  const getStatutBadge = (statut: string) => {
    const styles: any = {
      payé: 'bg-green-100 text-green-800',
      en_attente: 'bg-yellow-100 text-yellow-800',
      en_retard: 'bg-red-100 text-red-800'
    };
    const labels: any = {
      payé: 'Payé',
      en_attente: 'En attente',
      en_retard: 'En retard'
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[statut]}`}>{labels[statut]}</span>;
  };

  const formatMontant = (montant: number) => new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  const formatDate = (date: string | null) => !date ? '-' : new Date(date).toLocaleDateString('fr-FR');

  const filteredPaiements = paiements.filter(p => {
    const matchSearch = p.locataire.toLowerCase().includes(searchTerm.toLowerCase()) || p.bien.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'tous' || p.statut === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleAddPayment = () => {
    const locataire = locataires.find(l => l.id === parseInt(newPayment.locataireId));
    if (locataire && newPayment.montant && newPayment.datePaiement) {
      const nouveauPaiement = {
        id: paiements.length + 1,
        locataire: locataire.nom,
        bien: locataire.bien,
        montant: parseFloat(newPayment.montant),
        dateEcheance: new Date().toISOString().split('T')[0],
        datePaiement: newPayment.datePaiement,
        statut: 'payé',
        modePaiement: newPayment.modePaiement
      };
      setPaiements([...paiements, nouveauPaiement]);
      setShowAddPayment(false);
      setNewPayment({ locataireId: '', montant: '', datePaiement: '', modePaiement: 'Mobile Money' });
    }
  };

  const handleLocataireSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const locataire = locataires.find(l => l.id === parseInt(e.target.value));
    setNewPayment({ ...newPayment, locataireId: e.target.value, montant: locataire ? locataire.loyerMensuel : '' });
  };

  const stats = {
    totalCollecte: paiements.filter(p => p.statut === 'payé').reduce((sum, p) => sum + p.montant, 0),
    enAttente: paiements.filter(p => p.statut === 'en_attente').reduce((sum, p) => sum + p.montant, 0),
    enRetard: paiements.filter(p => p.statut === 'en_retard').reduce((sum, p) => sum + p.montant, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Paiements</h1>
          <p className="text-gray-600">Suivi des loyers et paiements des locataires</p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Collecté</p>
              <p className="text-2xl font-bold text-green-600">{formatMontant(stats.totalCollecte)}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="text-green-600" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">En Attente</p>
              <p className="text-2xl font-bold text-yellow-600">{formatMontant(stats.enAttente)}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <Calendar className="text-yellow-600" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">En Retard</p>
              <p className="text-2xl font-bold text-red-600">{formatMontant(stats.enRetard)}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <AlertCircle className="text-red-600" size={24} />
            </div>
          </div>
        </div>

        {/* Barre d'actions */}
        <div className="bg-white rounded-lg shadow p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 w-full md:w-auto relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par locataire ou bien..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="tous">Tous les statuts</option>
              <option value="payé">Payé</option>
              <option value="en_attente">En attente</option>
              <option value="en_retard">En retard</option>
            </select>

            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
              <Download size={20} /> Exporter
            </button>

            <button
              onClick={() => setShowAddPayment(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus size={20} /> Nouveau Paiement
            </button>
          </div>
        </div>

        {/* Tableau des paiements */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Locataire</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bien</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Échéance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Paiement</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mode</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPaiements.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{p.locataire}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{p.bien}</td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900">{formatMontant(p.montant)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(p.dateEcheance)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{formatDate(p.datePaiement)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{p.modePaiement || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{getStatutBadge(p.statut)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Nouveau Paiement */}
        {showAddPayment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold mb-4">Enregistrer un Paiement</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Locataire</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={newPayment.locataireId}
                    onChange={handleLocataireSelect}
                  >
                    <option value="">Sélectionner un locataire</option>
                    {locataires.map(loc => (
                      <option key={loc.id} value={loc.id}>{loc.nom} - {loc.bien}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Montant (FCFA)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={newPayment.montant}
                    onChange={(e) => setNewPayment({...newPayment, montant: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de Paiement</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={newPayment.datePaiement}
                    onChange={(e) => setNewPayment({...newPayment, datePaiement: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mode de Paiement</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    value={newPayment.modePaiement}
                    onChange={(e) => setNewPayment({...newPayment, modePaiement: e.target.value})}
                  >
                    <option value="Orange Money">Orange Money</option>
                    <option value="Mobile Money">Mobile Money</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowAddPayment(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Annuler</button>
                <button onClick={handleAddPayment} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Enregistrer</button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
