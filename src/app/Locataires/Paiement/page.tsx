'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import { DollarSign, Calendar, Download, CheckCircle, AlertCircle, Clock, CreditCard, Smartphone, Printer, Eye, TrendingUp } from 'lucide-react';

export default function PaiementLocataire() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('mobile');

  const locataire = {
    nom: 'Jovanie DEMANOU',
    photo: 'https://ui-avatars.com/api/?name=Jean+Dupont&background=4F46E5&color=fff&size=100',
    bien: 'Appartement A1 - , Bastos',
    contrat: 'CT-2024-001'
  };

  const infosPaiement = {
    loyerMensuel: 450000,
    charges: 25000,
    jourPaiement: 1,
    prochainEcheance: '2025-12-01',
    dernierPaiement: '2025-10-01',
    statutActuel: 'à_jour'
  };

  const historiquePaiements = [
    {
      id: 1,
      mois: 'Novembre 2025',
      dateEcheance: '2025-11-01',
      datePaiement: null,
      montant: 475000,
      statut: 'en_attente',
      modePaiement: null,
      reference: null
    },
    {
      id: 2,
      mois: 'Octobre 2025',
      dateEcheance: '2025-10-01',
      datePaiement: '2025-10-01',
      montant: 475000,
      statut: 'payé',
      modePaiement: 'Orange money',
      reference: 'PAY-2025-10-001'
    },
    {
      id: 3,
      mois: 'Septembre 2025',
      dateEcheance: '2025-09-01',
      datePaiement: '2025-09-28',
      montant: 475000,
      statut: 'payé',
      modePaiement: 'Espèces',
      reference: 'PAY-2025-09-001'
    },
    {
      id: 4,
      mois: 'Août 2025',
      dateEcheance: '2025-08-01',
      datePaiement: '2025-09-01',
      montant: 475000,
      statut: 'payé',
      modePaiement: 'Orange money',
      reference: 'PAY-2025-08-001'
    },
    {
      id: 5,
      mois: 'Juillet 2025',
      dateEcheance: '2025-07-01',
      datePaiement: '2025-08-01',
      montant: 475000,
      statut: 'payé',
      modePaiement: 'Orange money',
      reference: 'PAY-2025-07-001'
    }
  ];

  const modesPaiement = [
    {
    id: 'mtn',
    nom: 'MTN Mobile Money',
    icon: (
      <Image 
        src="/MTN.png" 
        alt="MTN Mobile Money" 
        width={24} 
        height={24} 
      />
    ),
    description: 'MTN Mobile Money',
    disponible: true
  },
  {
    id: 'orange',
    nom: 'Orange Money',
    icon: (
      <Image 
        src="/Orange.png" 
        alt="Orange Money" 
        width={24} 
        height={24} 
      />
    ),
    description: 'Orange Money',
    disponible: true
  },
    {
      id: 'especes',
      nom: 'Espèces',
      icon: <DollarSign size={24} />,
      description: 'Paiement au bureau du gestionnaire',
      disponible: true
    }
  ];

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getStatutBadge = (statut) => {
    const styles = {
      payé: 'bg-green-100 text-green-800',
      en_attente: 'bg-yellow-100 text-yellow-800',
      en_retard: 'bg-red-100 text-red-800'
    };
    const icons = {
      payé: <CheckCircle size={14} />,
      en_attente: <Clock size={14} />,
      en_retard: <AlertCircle size={14} />
    };
    const labels = {
      payé: 'Payé',
      en_attente: 'En attente',
      en_retard: 'En retard'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[statut]}`}>
        {icons[statut]}
        {labels[statut]}
      </span>
    );
  };

  const getJoursRestants = () => {
    const today = new Date();
    const echeance = new Date(infosPaiement.prochainEcheance);
    const diff = Math.ceil((echeance - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const handlePayment = () => {
    alert(`Paiement de ${formatMontant(infosPaiement.loyerMensuel + infosPaiement.charges)} initié via ${modesPaiement.find(m => m.id === selectedMethod)?.nom}`);
    setShowPaymentModal(false);
  };

  const stats = {
    totalPaye: historiquePaiements.filter(p => p.statut === 'payé').reduce((sum, p) => sum + p.montant, 0),
    nombrePaiements: historiquePaiements.filter(p => p.statut === 'payé').length,
    enAttente: historiquePaiements.filter(p => p.statut === 'en_attente').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <img 
              src={locataire.photo} 
              alt={locataire.nom}
              className="w-16 h-16 rounded-full"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mes Paiements</h1>
              <p className="text-gray-600">{locataire.bien}</p>
              <p className="text-sm text-gray-500">Contrat: {locataire.contrat}</p>
            </div>
          </div>
        </div>

        {/* Alerte prochain paiement */}
        {getJoursRestants() <= 7 && getJoursRestants() > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-orange-600 flex-shrink-0" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-orange-900">Rappel : Paiement à venir</p>
                <p className="text-sm text-orange-700">
                  Votre prochain loyer de {formatMontant(infosPaiement.loyerMensuel + infosPaiement.charges)} est dû dans {getJoursRestants()} jour(s) 
                  (le {formatDate(infosPaiement.prochainEcheance)})
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Carte Paiement Actuel */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg p-8 mb-8 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-blue-200 text-sm mb-2">Montant mensuel</p>
              <p className="text-5xl font-bold">{formatMontant(infosPaiement.loyerMensuel + infosPaiement.charges)}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-blue-200">
                <span>Loyer: {formatMontant(infosPaiement.loyerMensuel)}</span>
                <span>•</span>
                <span>Charges: {formatMontant(infosPaiement.charges)}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-blue-200 text-sm mb-2">Prochain paiement</p>
              <p className="text-2xl font-bold">{formatDate(infosPaiement.prochainEcheance)}</p>
              <p className="text-sm text-blue-200 mt-1">
                {getJoursRestants() > 0 ? `Dans ${getJoursRestants()} jours` : 'Aujourd\'hui'}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-blue-500">
            <div className="flex items-center gap-2">
              {infosPaiement.statutActuel === 'à_jour' ? (
                <>
                  <CheckCircle size={20} />
                  <span className="font-semibold">Paiements à jour</span>
                </>
              ) : (
                <>
                  <AlertCircle size={20} />
                  <span className="font-semibold">Retard de paiement</span>
                </>
              )}
            </div>
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-semibold flex items-center gap-2"
            >
              <DollarSign size={20} />
              Payer maintenant
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total payé</span>
              <TrendingUp className="text-green-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-green-600">{formatMontant(stats.totalPaye)}</p>
            <p className="text-xs text-gray-500 mt-1">{stats.nombrePaiements} paiements effectués</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Dernier paiement</span>
              <Calendar className="text-blue-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{formatDate(infosPaiement.dernierPaiement)}</p>
            <p className="text-xs text-gray-500 mt-1">Il y a {Math.ceil((new Date() - new Date(infosPaiement.dernierPaiement)) / (1000 * 60 * 60 * 24))} jours</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">En attente</span>
              <Clock className="text-orange-600" size={20} />
            </div>
            <p className="text-2xl font-bold text-orange-600">{stats.enAttente}</p>
            <p className="text-xs text-gray-500 mt-1">paiement(s) à effectuer</p>
          </div>
        </div>

        {/* Historique des paiements */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Historique des Paiements</h2>
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-2">
                <Download size={18} />
                Exporter
              </button>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {historiquePaiements.map((paiement) => (
              <div key={paiement.id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      paiement.statut === 'payé' ? 'bg-green-100' :
                      paiement.statut === 'en_attente' ? 'bg-yellow-100' :
                      'bg-red-100'
                    }`}>
                      {paiement.statut === 'payé' ? (
                        <CheckCircle className="text-green-600" size={24} />
                      ) : paiement.statut === 'en_attente' ? (
                        <Clock className="text-yellow-600" size={24} />
                      ) : (
                        <AlertCircle className="text-red-600" size={24} />
                      )}
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-900">{paiement.mois}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <span>Échéance: {formatDate(paiement.dateEcheance)}</span>
                        {paiement.datePaiement && (
                          <>
                            <span>•</span>
                            <span>Payé le: {formatDate(paiement.datePaiement)}</span>
                          </>
                        )}
                      </div>
                      {paiement.modePaiement && (
                        <p className="text-xs text-gray-500 mt-1">
                          {paiement.modePaiement} • Réf: {paiement.reference}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">{formatMontant(paiement.montant)}</p>
                    <div className="mt-2">{getStatutBadge(paiement.statut)}</div>
                    {paiement.statut === 'payé' && (
                      <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                        <Printer size={14} />
                        Reçu
                      </button>
                    )}
                    {paiement.statut === 'en_attente' && (
                      <button 
                        onClick={() => setShowPaymentModal(true)}
                        className="mt-2 text-sm text-green-600 hover:text-green-700 font-semibold"
                      >
                        Payer
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Informations de paiement */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="font-bold text-blue-900 mb-4">📋 Informations importantes</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>• Le loyer est payable le <span className="font-semibold">{infosPaiement.jourPaiement} de chaque mois</span></p>
            <p>• En cas de retard, des pénalités peuvent être appliquées</p>
            <p>• Conservez tous vos reçus de paiement</p>
            <p>• Pour toute question, contactez votre gestionnaire</p>
          </div>
        </div>

        {/* Modal Paiement */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
              <h2 className="text-2xl font-bold mb-6">Effectuer un Paiement</h2>
              
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Montant à payer</span>
                  <span className="text-3xl font-bold text-blue-600">
                    {formatMontant(infosPaiement.loyerMensuel + infosPaiement.charges)}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  <p>Loyer: {formatMontant(infosPaiement.loyerMensuel)}</p>
                  <p>Charges: {formatMontant(infosPaiement.charges)}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold mb-4">Choisissez votre mode de paiement</h3>
                <div className="space-y-3">
                  {modesPaiement.map((mode) => (
                    <div
                      key={mode.id}
                      onClick={() => mode.disponible && setSelectedMethod(mode.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                        selectedMethod === mode.id
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      } ${!mode.disponible && 'opacity-50 cursor-not-allowed'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          selectedMethod === mode.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {mode.icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{mode.nom}</h4>
                          <p className="text-sm text-gray-600">{mode.description}</p>
                        </div>
                        {selectedMethod === mode.id && (
                          <CheckCircle className="text-blue-600" size={24} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedMethod === 'mobile' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-yellow-800">
                    <span className="font-semibold">💡 Instructions: </span>
                    Vous recevrez un code USSD sur votre téléphone pour valider le paiement.
                  </p>
                </div>
              )}

              {selectedMethod === 'virement' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-blue-800 font-semibold mb-2">Coordonnées bancaires:</p>
                  <div className="text-sm text-blue-800 space-y-1">
                    <p>Banque: Banque Internationale du Cameroun</p>
                    <p>IBAN: CM21 1000 2000 3000 4000 5000 67</p>
                    <p>Titulaire: IMMOGEST SARL</p>
                  </div>
                </div>
              )}

              {selectedMethod === 'especes' && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-orange-800">
                    <span className="font-semibold">📍 Adresse: </span>
                    Bureau IMMOGEST, Avenue Kennedy, Akwa - Douala. Ouvert du Lundi au Vendredi, 8h-17h.
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  onClick={handlePayment}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                >
                  Confirmer le paiement
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}