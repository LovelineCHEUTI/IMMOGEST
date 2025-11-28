'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { ArrowLeft, FileText, User, Home, Calendar, DollarSign, Edit, Download, Printer, RefreshCw, XCircle, CheckCircle, AlertCircle, Clock, Mail, Phone } from 'lucide-react';

export default function DetailsContrat() {
  const [activeTab, setActiveTab] = useState('general');

  const contrat = {
    numero: 'CT-2024-001',
    statut: 'actif',
    dateSignature: '2024-01-10',
    dateDebut: '2024-01-15',
    dateFin: '2026-01-14',
    duree: 24,
    typeContrat: 'Location nue',
    locataire: {
      nom: 'Jovanie Demanou',
      photo: 'https://ui-avatars.com/api/?name=Jovanie+Demanou&background=4F46E5&color=fff&size=200',
      telephone: '+237 690 123 456',
      email: 'jovaniedemanou@email.com',
      profession: 'Ingénieur Informatique',
      employeur: 'TechCorp SARL',
      dateNaissance: '1985-05-15',
      situationFamiliale: 'Marié',
      nombreEnfants: 2
    },
    bien: {
      reference: 'BN-001',
      nom: 'Appartement Lumineux ',
      adresse: 'Entrée général mambou',
      quartier: 'Bastos',
      ville: 'Yaoundé',
      type: 'Appartement',
      surface: 85,
      chambres: 3,
      sallesBain: 2
    },
    conditions: {
      loyerMensuel: 450000,
      charges: 25000,
      caution: 900000,
      jourPaiement: 1,
      modePaiement: 'Virement bancaire',
      indexation: 'Annuelle - 2%',
      avances: 0
    },
    clauses: {
      animaux: false,
      souslocation: false,
      travaux: 'Interdits sans accord écrit',
      entretien: 'Locataire responsable entretien courant',
      assurance: 'Assurance habitation obligatoire',
      resiliation: 'Préavis 3 mois',
      particulieres: [
        'Animaux non autorisés',
        'Pas de modifications structurelles',
        'Entretien jardin par locataire'
      ]
    },
    historique: [
      {
        id: 1,
        date: '2024-01-15',
        type: 'creation',
        titre: 'Création du contrat',
        description: 'Signature initiale du bail',
        auteur: 'Gestionnaire IMMOGEST'
      },
      {
        id: 2,
        date: '2024-01-15',
        type: 'paiement',
        titre: 'Paiement caution',
        description: 'Caution de 900 000 FCFA versée',
        auteur: 'Jean Dupont'
      },
      {
        id: 3,
        date: '2024-01-15',
        type: 'paiement',
        titre: 'Premier loyer',
        description: 'Loyer de 450 000 FCFA payé',
        auteur: 'Jean Dupont'
      },
      {
        id: 4,
        date: '2024-06-30',
        type: 'modification',
        titre: 'Renouvellement anticipé',
        description: 'Avenant signé pour prolongation',
        auteur: 'Gestionnaire IMMOGEST'
      }
    ],
    documents: [
      {
        id: 1,
        nom: 'Contrat de location signé',
        type: 'Contrat',
        date: '2024-01-10',
        taille: '1.5 MB'
      },
      {
        id: 2,
        nom: 'État des lieux entrée',
        type: 'État des lieux',
        date: '2024-01-15',
        taille: '3.2 MB'
      },
      {
        id: 3,
        nom: 'Quittance caution',
        type: 'Financier',
        date: '2024-01-15',
        taille: '234 KB'
      },
      {
        id: 4,
        nom: 'Avenant renouvellement',
        type: 'Avenant',
        date: '2024-06-30',
        taille: '432 KB'
      },
      {
        id: 5,
        nom: 'Assurance habitation',
        type: 'Assurance',
        date: '2024-01-12',
        taille: '567 KB'
      }
    ],
    paiements: [
      { mois: 'Octobre 2025', montant: 450000, statut: 'payé', date: '2025-10-01' },
      { mois: 'Septembre 2025', montant: 450000, statut: 'payé', date: '2025-09-28' },
      { mois: 'Août 2025', montant: 450000, statut: 'payé', date: '2025-09-01' },
      { mois: 'Juillet 2025', montant: 450000, statut: 'payé', date: '2025-08-01' },
      { mois: 'Juin 2025', montant: 450000, statut: 'payé', date: '2025-07-02' }
    ],
    renouvellements: [
      {
        id: 1,
        date: '2024-06-30',
        ancienneDateFin: '2026-01-14',
        nouvelleDateFin: '2026-01-14',
        ancienLoyer: 450000,
        nouveauLoyer: 450000,
        motif: 'Renouvellement anticipé à la demande du locataire'
      }
    ]
  };

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getStatutBadge = (statut) => {
    const styles = {
      actif: 'bg-green-100 text-green-800',
      expire_bientot: 'bg-orange-100 text-orange-800',
      expiré: 'bg-red-100 text-red-800',
      suspendu: 'bg-gray-100 text-gray-800'
    };
    const icons = {
      actif: <CheckCircle size={16} />,
      expire_bientot: <AlertCircle size={16} />,
      expiré: <XCircle size={16} />,
      suspendu: <Clock size={16} />
    };
    const labels = {
      actif: 'Actif',
      expire_bientot: 'Expire bientôt',
      expiré: 'Expiré',
      suspendu: 'Suspendu'
    };
    return (
      <span className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 ${styles[statut]}`}>
        {icons[statut]}
        {labels[statut]}
      </span>
    );
  };

  const getJoursRestants = () => {
    const today = new Date();
    const fin = new Date(contrat.dateFin);
    const diff = Math.ceil((fin - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getPourcentageEcoule = () => {
    const debut = new Date(contrat.dateDebut);
    const fin = new Date(contrat.dateFin);
    const today = new Date();
    const total = fin - debut;
    const ecoule = today - debut;
    return Math.min(100, Math.max(0, (ecoule / total) * 100));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <Link href= '/Contrat' name="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft size={20} />
            <span>Retour</span>
          </Link>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <h1 className="text-3xl font-bold text-gray-900">Contrat {contrat.numero}</h1>
                  {getStatutBadge(contrat.statut)}
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>Du {formatDate(contrat.dateDebut)} au {formatDate(contrat.dateFin)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={16} />
                    <span>{contrat.typeContrat}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span className={getJoursRestants() <= 90 ? 'text-orange-600 font-semibold' : ''}>
                      {getJoursRestants()} jours restants
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                  <Edit size={18} />
                  Modifier
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                  <RefreshCw size={18} />
                  Renouveler
                </button>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2">
                  <Download size={18} />
                  PDF
                </button>
              </div>
            </div>

            {/* Barre de progression */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progression du contrat</span>
                <span>{getPourcentageEcoule().toFixed(0)}% écoulé</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 rounded-full transition-all"
                  style={{ width: `${getPourcentageEcoule()}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Informations rapides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Locataire</h3>
              <img 
                src={contrat.locataire.photo} 
                alt={contrat.locataire.nom}
                className="w-12 h-12 rounded-full"
              />
            </div>
            <p className="font-bold text-xl mb-2">{contrat.locataire.nom}</p>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>{contrat.locataire.telephone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>{contrat.locataire.email}</span>
              </div>
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm font-semibold">
              Voir profil complet
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Bien loué</h3>
              <Home className="text-blue-600" size={24} />
            </div>
            <p className="font-bold text-xl mb-2">{contrat.bien.nom}</p>
            <div className="space-y-1 text-sm text-gray-600">
              <p>{contrat.bien.adresse}</p>
              <p>{contrat.bien.quartier}, {contrat.bien.ville}</p>
              <p className="text-xs">{contrat.bien.type} • {contrat.bien.surface} m² • {contrat.bien.chambres} ch.</p>
            </div>
            <button className="mt-4 w-full px-4 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 text-sm font-semibold">
              Voir le bien
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Finances</h3>
              <DollarSign className="text-green-600" size={24} />
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Loyer mensuel</p>
                <p className="text-2xl font-bold text-blue-600">{formatMontant(contrat.conditions.loyerMensuel)}</p>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Charges</span>
                <span className="font-semibold">{formatMontant(contrat.conditions.charges)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Caution</span>
                <span className="font-semibold">{formatMontant(contrat.conditions.caution)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('general')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'general'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Informations Générales
              </button>
              <button
                onClick={() => setActiveTab('conditions')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'conditions'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Conditions Financières
              </button>
              <button
                onClick={() => setActiveTab('clauses')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'clauses'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Clauses
              </button>
              <button
                onClick={() => setActiveTab('paiements')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'paiements'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Paiements
              </button>
              <button
                onClick={() => setActiveTab('documents')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'documents'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Documents
              </button>
              <button
                onClick={() => setActiveTab('historique')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'historique'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Historique
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Tab Informations Générales */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">Détails du Contrat</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Numéro de contrat</label>
                      <p className="font-semibold text-gray-900">{contrat.numero}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Type de contrat</label>
                      <p className="font-semibold text-gray-900">{contrat.typeContrat}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de signature</label>
                      <p className="font-semibold text-gray-900">{formatDate(contrat.dateSignature)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Statut</label>
                      <div className="mt-1">{getStatutBadge(contrat.statut)}</div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de début</label>
                      <p className="font-semibold text-gray-900">{formatDate(contrat.dateDebut)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de fin</label>
                      <p className="font-semibold text-gray-900">{formatDate(contrat.dateFin)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Durée</label>
                      <p className="font-semibold text-gray-900">{contrat.duree} mois</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Nombre de renouvellements</label>
                      <p className="font-semibold text-gray-900">{contrat.renouvellements.length}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Informations Locataire</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Nom complet</label>
                      <p className="font-semibold text-gray-900">{contrat.locataire.nom}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de naissance</label>
                      <p className="font-semibold text-gray-900">{formatDate(contrat.locataire.dateNaissance)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Profession</label>
                      <p className="font-semibold text-gray-900">{contrat.locataire.profession}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Employeur</label>
                      <p className="font-semibold text-gray-900">{contrat.locataire.employeur}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Situation familiale</label>
                      <p className="font-semibold text-gray-900">{contrat.locataire.situationFamiliale} - {contrat.locataire.nombreEnfants} enfant(s)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Informations Bien</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Référence</label>
                      <p className="font-semibold text-gray-900">{contrat.bien.reference}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Type</label>
                      <p className="font-semibold text-gray-900">{contrat.bien.type}</p>
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm text-gray-600">Adresse complète</label>
                      <p className="font-semibold text-gray-900">{contrat.bien.adresse}, {contrat.bien.quartier}, {contrat.bien.ville}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Surface</label>
                      <p className="font-semibold text-gray-900">{contrat.bien.surface} m²</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Composition</label>
                      <p className="font-semibold text-gray-900">{contrat.bien.chambres} chambres, {contrat.bien.sallesBain} salles de bain</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Conditions Financières */}
            {activeTab === 'conditions' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <label className="text-sm text-gray-600 block mb-2">Loyer mensuel</label>
                    <p className="text-3xl font-bold text-blue-600">{formatMontant(contrat.conditions.loyerMensuel)}</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                    <label className="text-sm text-gray-600 block mb-2">Charges mensuelles</label>
                    <p className="text-3xl font-bold text-gray-900">{formatMontant(contrat.conditions.charges)}</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <label className="text-sm text-gray-600 block mb-2">Caution versée</label>
                    <p className="text-3xl font-bold text-green-600">{formatMontant(contrat.conditions.caution)}</p>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <label className="text-sm text-gray-600 block mb-2">Total mensuel</label>
                    <p className="text-3xl font-bold text-purple-600">
                      {formatMontant(contrat.conditions.loyerMensuel + contrat.conditions.charges)}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Modalités de Paiement</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Jour de paiement</label>
                      <p className="font-semibold text-gray-900">Le {contrat.conditions.jourPaiement} de chaque mois</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Mode de paiement</label>
                      <p className="font-semibold text-gray-900">{contrat.conditions.modePaiement}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Indexation</label>
                      <p className="font-semibold text-gray-900">{contrat.conditions.indexation}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Avances versées</label>
                      <p className="font-semibold text-gray-900">{contrat.conditions.avances} mois</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-900 mb-2">Calcul de la caution</h4>
                  <p className="text-sm text-yellow-800">
                    La caution correspond à {(contrat.conditions.caution / contrat.conditions.loyerMensuel)} mois de loyer 
                    ({formatMontant(contrat.conditions.caution)}), conformément à la réglementation.
                  </p>
                </div>
              </div>
            )}

            {/* Tab Clauses */}
            {activeTab === 'clauses' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">Clauses Standard</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-semibold">Animaux autorisés</span>
                      {contrat.clauses.animaux ? (
                        <CheckCircle className="text-green-600" size={24} />
                      ) : (
                        <XCircle className="text-red-600" size={24} />
                      )}
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <span className="font-semibold">Sous-location autorisée</span>
                      {contrat.clauses.souslocation ? (
                        <CheckCircle className="text-green-600" size={24} />
                      ) : (
                        <XCircle className="text-red-600" size={24} />
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Obligations</h3>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-1">Travaux</h4>
                      <p className="text-sm text-blue-800">{contrat.clauses.travaux}</p>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-1">Entretien</h4>
                      <p className="text-sm text-blue-800">{contrat.clauses.entretien}</p>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-1">Assurance</h4>
                      <p className="text-sm text-blue-800">{contrat.clauses.assurance}</p>
                    </div>
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-1">Résiliation</h4>
                      <p className="text-sm text-blue-800">{contrat.clauses.resiliation}</p>
                    </div>
                  </div>
                </div>

                {contrat.clauses.particulieres.length > 0 && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Clauses Particulières</h3>
                    <div className="space-y-2">
                      {contrat.clauses.particulieres.map((clause, index) => (
                        <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
                          <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
                          <p className="text-sm text-gray-800">{clause}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab Paiements */}
            {activeTab === 'paiements' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Historique des Paiements</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                    Voir tous les paiements
                  </button>
                </div>

                <div className="space-y-3">
                  {contrat.paiements.map((paiement, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-full">
                          <DollarSign className="text-green-600" size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{paiement.mois}</h4>
                          <p className="text-sm text-gray-600">Payé le {formatDate(paiement.date)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-600">{formatMontant(paiement.montant)}</p>
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                          {paiement.statut}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-800">Total des loyers perçus</p>
                      <p className="text-2xl font-bold text-blue-900">
                        {formatMontant(contrat.paiements.reduce((sum, p) => sum + p.montant, 0))}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-blue-800">Nombre de paiements</p>
                      <p className="text-2xl font-bold text-blue-900">{contrat.paiements.length}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Documents */}
            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Documents du Contrat</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm flex items-center gap-2">
                    <Download size={16} />
                    Télécharger tout
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {contrat.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                          <FileText className="text-blue-600" size={24} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{doc.nom}</h4>
                          <div className="flex items-center gap-3 text-sm text-gray-600">
                            <span>{doc.type}</span>
                            <span>•</span>
                            <span>{doc.taille}</span>
                            <span>•</span>
                            <span>{formatDate(doc.date)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                          <Download size={18} />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-50 rounded">
                          <Printer size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Historique */}
            {activeTab === 'historique' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Historique du Contrat</h3>
                
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  
                  {contrat.historique.map((event) => (
                    <div key={event.id} className="relative pl-12 pb-8 last:pb-0">
                      <div className="absolute left-0 w-8 h-8 bg-white border-2 border-blue-600 rounded-full flex items-center justify-center">
                        {event.type === 'creation' && <FileText size={16} className="text-blue-600" />}
                        {event.type === 'paiement' && <DollarSign size={16} className="text-green-600" />}
                        {event.type === 'modification' && <Edit size={16} className="text-orange-600" />}
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-900">{event.titre}</h4>
                          <span className="text-sm text-gray-600">{formatDate(event.date)}</span>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">{event.description}</p>
                        <p className="text-xs text-gray-500">Par: {event.auteur}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {contrat.renouvellements.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Renouvellements</h3>
                    <div className="space-y-3">
                      {contrat.renouvellements.map((renouvellement) => (
                        <div key={renouvellement.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-bold text-green-900">Renouvellement #{renouvellement.id}</h4>
                            <span className="text-sm text-gray-600">{formatDate(renouvellement.date)}</span>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                            <div>
                              <span className="text-gray-600">Ancienne échéance: </span>
                              <span className="font-semibold">{formatDate(renouvellement.ancienneDateFin)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Nouvelle échéance: </span>
                              <span className="font-semibold">{formatDate(renouvellement.nouvelleDateFin)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Ancien loyer: </span>
                              <span className="font-semibold">{formatMontant(renouvellement.ancienLoyer)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Nouveau loyer: </span>
                              <span className="font-semibold">{formatMontant(renouvellement.nouveauLoyer)}</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700 italic">{renouvellement.motif}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}