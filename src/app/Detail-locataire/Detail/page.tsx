"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, User, Phone, Mail, MapPin, Briefcase, Calendar, Home, DollarSign, FileText, Edit, Trash2, CheckCircle, AlertCircle, Clock, Download, Send } from 'lucide-react';

export default function FicheLocataire() {
  const [activeTab, setActiveTab] = useState('infos');

  const locataire = {
    id: 1,
    nom: 'Jovanie Demanou',
    photo: 'https://ui-avatars.com/api/?name=Jovanie+Demanou &background=4F46E5&color=fff&size=200',
    telephone: '+237 690 123 456',
    telephoneSecondaire: '+237 677 654 321',
    email: 'jovaniedemanou@email.com',
    dateNaissance: '1985-05-15',
    lieuNaissance: 'Yaoundé',
    nationalite: 'Camerounaise',
    profession: 'Ingénieur Informatique',
    employeur: 'TechCorp SARL',
    revenuMensuel: 1200000,
    situationFamiliale: 'Marié',
    nombreEnfants: 2,
    personneContact: {
      nom: 'robert Demanou',
      relation: 'Époux',
      telephone: '+237 677 888 999'
    },
    adresseActuelle: 'Entrée général mambou, Bastos, Yaoundé',
    bien: {
      reference: 'BN-001',
      nom: 'Appartement Lumineux ',
      adresse: 'Entrée général mambou',
      quartier: 'Bastos',
      type: 'Appartement',
      surface: 85
    },
    contrat: {
      numero: 'CT-2024-001',
      dateDebut: '2024-01-15',
      dateFin: '2026-01-14',
      duree: 24,
      loyerMensuel: 450000,
      charges: 25000,
      caution: 900000,
      statut: 'actif',
      typeContrat: 'Location nue',
      clauseParticuliere: 'Animaux non autorisés'
    },
    paiements: {
      dernierPaiement: '2025-10-01',
      montantDernierPaiement: 450000,
      statutPaiement: 'à_jour',
      totalPaye: 4950000,
      nombrePaiements: 11,
      retards: 0
    },
    documents: [
      { id: 1, nom: 'CNI', type: 'Identité', date: '2024-01-10', statut: 'valide' },
      { id: 2, nom: 'Contrat de travail', type: 'Professionnel', date: '2024-01-10', statut: 'valide' },
      { id: 3, nom: 'Bulletins de salaire (3 mois)', type: 'Professionnel', date: '2024-01-10', statut: 'valide' },
      { id: 4, nom: 'Attestation employeur', type: 'Professionnel', date: '2024-01-10', statut: 'valide' },
      { id: 5, nom: 'Contrat de location', type: 'Contrat', date: '2024-01-15', statut: 'actif' },
      { id: 6, nom: 'État des lieux entrée', type: 'État des lieux', date: '2024-01-15', statut: 'valide' },
      { id: 7, nom: 'Quittance caution', type: 'Financier', date: '2024-01-15', statut: 'valide' }
    ],
    historiquePaiements: [
      { id: 1, date: '2025-10-01', montant: 450000, type: 'Loyer', mode: 'Virement', statut: 'payé', reference: 'PAY-2025-10' },
      { id: 2, date: '2025-09-28', montant: 450000, type: 'Loyer', mode: 'Espèces', statut: 'payé', reference: 'PAY-2025-09' },
      { id: 3, date: '2025-09-01', montant: 450000, type: 'Loyer', mode: 'Virement', statut: 'payé', reference: 'PAY-2025-08' },
      { id: 4, date: '2025-08-01', montant: 450000, type: 'Loyer', mode: 'Virement', statut: 'payé', reference: 'PAY-2025-07' },
      { id: 5, date: '2025-07-02', montant: 450000, type: 'Loyer', mode: 'Virement', statut: 'payé', reference: 'PAY-2025-06' }
    ],
    incidents: [
      {
        id: 1,
        date: '2025-08-15',
        type: 'Maintenance',
        titre: 'Demande réparation climatisation',
        description: 'Climatisation chambre principale ne refroidit plus',
        statut: 'résolu',
        dateResolution: '2025-08-20'
      },
      {
        id: 2,
        date: '2025-03-10',
        type: 'Réclamation',
        titre: 'Problème peinture salon',
        description: 'Demande de rafraîchissement peinture',
        statut: 'résolu',
        dateResolution: '2025-05-22'
      }
    ],
    notes: [
      {
        id: 1,
        date: '2024-01-15',
        auteur: 'Gestionnaire',
        contenu: 'Excellent dossier. Locataire sérieux et solvable. Recommandé par son employeur.'
      },
      {
        id: 2,
        date: '2024-06-30',
        auteur: 'Gestionnaire',
        contenu: 'Renouvellement contrat sans problème. Locataire toujours à jour dans ses paiements.'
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
      à_jour: 'bg-green-100 text-green-800',
      en_retard: 'bg-red-100 text-red-800',
      en_attente: 'bg-yellow-100 text-yellow-800'
    };
    const labels = {
      à_jour: 'À jour',
      en_retard: 'En retard',
      en_attente: 'En attente'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[statut]}`}>
        {labels[statut]}
      </span>
    );
  };

  const getStatutContratBadge = (statut) => {
    const styles = {
      actif: 'bg-green-100 text-green-800',
      expire: 'bg-red-100 text-red-800',
      expire_bientot: 'bg-orange-100 text-orange-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[statut]}`}>
        {statut === 'actif' ? 'Actif' : statut === 'expire' ? 'Expiré' : 'Expire bientôt'}
      </span>
    );
  };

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
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-6">
                <img 
                  src={locataire.photo} 
                  alt={locataire.nom}
                  className="w-24 h-24 rounded-full"
                />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{locataire.nom}</h1>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone size={18} />
                      <span>{locataire.telephone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail size={18} />
                      <span>{locataire.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase size={18} />
                      <span>{locataire.profession} • {locataire.employeur}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                  <Edit size={18} />
                  Modifier
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                  <Send size={18} />
                  Contacter
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                  <Trash2 size={18} />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Statut et indicateurs rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Statut Paiement</span>
              <CheckCircle className="text-green-600" size={24} />
            </div>
            <div className="flex items-center gap-2">
              {getStatutBadge(locataire.paiements.statutPaiement)}
            </div>
            <p className="text-xs text-gray-500 mt-2">Dernier: {formatDate(locataire.paiements.dernierPaiement)}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Contrat</span>
              <FileText className="text-blue-600" size={24} />
            </div>
            <div className="flex items-center gap-2">
              {getStatutContratBadge(locataire.contrat.statut)}
            </div>
            <p className="text-xs text-gray-500 mt-2">Fin: {formatDate(locataire.contrat.dateFin)}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <span className="text-sm text-gray-600 block mb-2">Loyer Mensuel</span>
            <p className="text-2xl font-bold text-blue-600">{formatMontant(locataire.contrat.loyerMensuel)}</p>
            <p className="text-xs text-gray-500 mt-2">+ {formatMontant(locataire.contrat.charges)} charges</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <span className="text-sm text-gray-600 block mb-2">Total Payé</span>
            <p className="text-2xl font-bold text-green-600">{formatMontant(locataire.paiements.totalPaye)}</p>
            <p className="text-xs text-gray-500 mt-2">{locataire.paiements.nombrePaiements} paiements</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('infos')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'infos'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Informations Personnelles
              </button>
              <button
                onClick={() => setActiveTab('contrat')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'contrat'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Contrat & Bien
              </button>
              <button
                onClick={() => setActiveTab('paiements')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'paiements'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Historique Paiements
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
                onClick={() => setActiveTab('incidents')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'incidents'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Incidents & Réclamations
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'notes'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Notes
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Tab Informations Personnelles */}
            {activeTab === 'infos' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">Identité</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Date de naissance</label>
                      <p className="text-gray-900 font-semibold">{formatDate(locataire.dateNaissance)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Lieu de naissance</label>
                      <p className="text-gray-900 font-semibold">{locataire.lieuNaissance}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Nationalité</label>
                      <p className="text-gray-900 font-semibold">{locataire.nationalite}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Situation familiale</label>
                      <p className="text-gray-900 font-semibold">{locataire.situationFamiliale} • {locataire.nombreEnfants} enfant(s)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Contact</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Téléphone principal</label>
                      <p className="text-gray-900 font-semibold">{locataire.telephone}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Téléphone secondaire</label>
                      <p className="text-gray-900 font-semibold">{locataire.telephoneSecondaire}</p>
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm text-gray-600">Email</label>
                      <p className="text-gray-900 font-semibold">{locataire.email}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Informations Professionnelles</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Profession</label>
                      <p className="text-gray-900 font-semibold">{locataire.profession}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Employeur</label>
                      <p className="text-gray-900 font-semibold">{locataire.employeur}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Revenu mensuel</label>
                      <p className="text-gray-900 font-semibold">{formatMontant(locataire.revenuMensuel)}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Personne à Contacter</h3>
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Nom</label>
                      <p className="text-gray-900 font-semibold">{locataire.personneContact.nom}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Relation</label>
                      <p className="text-gray-900 font-semibold">{locataire.personneContact.relation}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Téléphone</label>
                      <p className="text-gray-900 font-semibold">{locataire.personneContact.telephone}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Contrat & Bien */}
            {activeTab === 'contrat' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Bien Loué</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Référence</label>
                      <p className="text-gray-900 font-semibold">{locataire.bien.reference}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Type</label>
                      <p className="text-gray-900 font-semibold">{locataire.bien.type}</p>
                    </div>
                    <div className="col-span-2">
                      <label className="text-sm text-gray-600">Adresse</label>
                      <p className="text-gray-900 font-semibold">{locataire.bien.adresse}, {locataire.bien.quartier}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Surface</label>
                      <p className="text-gray-900 font-semibold">{locataire.bien.surface} m²</p>
                    </div>
                  </div>
                  <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Voir le bien
                  </button>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Détails du Contrat</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-600">Numéro de contrat</label>
                      <p className="text-gray-900 font-semibold">{locataire.contrat.numero}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Type de contrat</label>
                      <p className="text-gray-900 font-semibold">{locataire.contrat.typeContrat}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de début</label>
                      <p className="text-gray-900 font-semibold">{formatDate(locataire.contrat.dateDebut)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Date de fin</label>
                      <p className="text-gray-900 font-semibold">{formatDate(locataire.contrat.dateFin)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Durée</label>
                      <p className="text-gray-900 font-semibold">{locataire.contrat.duree} mois</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Statut</label>
                      <div className="mt-1">{getStatutContratBadge(locataire.contrat.statut)}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Conditions Financières</h3>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <label className="text-sm text-gray-600 block mb-2">Loyer mensuel</label>
                      <p className="text-2xl font-bold text-blue-600">{formatMontant(locataire.contrat.loyerMensuel)}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <label className="text-sm text-gray-600 block mb-2">Charges</label>
                      <p className="text-2xl font-bold text-gray-900">{formatMontant(locataire.contrat.charges)}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <label className="text-sm text-gray-600 block mb-2">Caution</label>
                      <p className="text-2xl font-bold text-gray-900">{formatMontant(locataire.contrat.caution)}</p>
                    </div>
                  </div>
                </div>

                {locataire.contrat.clauseParticuliere && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-bold text-gray-900 mb-2">Clauses particulières</h4>
                    <p className="text-gray-700">{locataire.contrat.clauseParticuliere}</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab Historique Paiements */}
            {activeTab === 'paiements' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Historique des Paiements</h3>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                    <Download size={18} />
                    Exporter
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Total des paiements</p>
                      <p className="text-xl font-bold text-blue-600">{formatMontant(locataire.paiements.totalPaye)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Nombre de paiements</p>
                      <p className="text-xl font-bold text-gray-900">{locataire.paiements.nombrePaiements}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Retards</p>
                      <p className="text-xl font-bold text-green-600">{locataire.paiements.retards}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {locataire.historiquePaiements.map((paiement) => (
                    <div key={paiement.id} className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="bg-green-100 p-3 rounded-full">
                            <DollarSign className="text-green-600" size={24} />
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900">{paiement.type} - {formatDate(paiement.date)}</h4>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                              <span>Mode: {paiement.mode}</span>
                              <span>•</span>
                              <span>Réf: {paiement.reference}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-green-600">{formatMontant(paiement.montant)}</p>
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">{paiement.statut}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Documents */}
            {activeTab === 'documents' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Documents du Locataire</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <FileText size={18} />
                    Ajouter un document
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {locataire.documents.map((doc) => (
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
                            <span>{formatDate(doc.date)}</span>
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              doc.statut === 'valide' ? 'bg-green-100 text-green-800' :
                              doc.statut === 'actif' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {doc.statut}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                        Télécharger
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Incidents & Réclamations */}
            {activeTab === 'incidents' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Incidents & Réclamations</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Nouvelle réclamation
                  </button>
                </div>

                {locataire.incidents.length > 0 ? (
                  <div className="space-y-3">
                    {locataire.incidents.map((incident) => (
                      <div key={incident.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-bold text-gray-900">{incident.titre}</h4>
                              <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded-full">
                                {incident.type}
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm mb-2">{incident.description}</p>
                          </div>
                          <span className={`px-3 py-1 rounded text-xs font-semibold ${
                            incident.statut === 'résolu' ? 'bg-green-100 text-green-800' :
                            incident.statut === 'en_cours' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {incident.statut}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Signalé le: {formatDate(incident.date)}</span>
                          {incident.dateResolution && (
                            <>
                              <span>•</span>
                              <span>Résolu le: {formatDate(incident.dateResolution)}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <AlertCircle size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">Aucun incident ou réclamation</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab Notes */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Notes & Observations</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Ajouter une note
                  </button>
                </div>

                <div className="space-y-3">
                  {locataire.notes.map((note) => (
                    <div key={note.id} className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <User size={16} />
                          <span className="font-semibold">{note.auteur}</span>
                          <span>•</span>
                          <span>{formatDate(note.date)}</span>
                        </div>
                      </div>
                      <p className="text-gray-800">{note.contenu}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}