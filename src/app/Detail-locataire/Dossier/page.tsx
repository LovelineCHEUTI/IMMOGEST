'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, User, Phone, Mail, Briefcase, Home, DollarSign, FileText, CheckCircle, XCircle, Clock, AlertCircle, Eye, Download, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function DossierCandidature() {
  const [filterStatut, setFilterStatut] = useState('tous');
  const [selectedCandidat, setSelectedCandidat] = useState(null);

  const candidatures = [
    {
      id: 1,
      nom: 'François Nguema',
      photo: 'https://ui-avatars.com/api/?name=Francois+Nguema&background=4F46E5&color=fff',
      telephone: '+237 690 555 444',
      email: 'francois.nguema@email.com',
      dateNaissance: '1988-03-20',
      profession: 'Comptable',
      employeur: 'Cabinet Expertise SARL',
      revenuMensuel: 850000,
      situationFamiliale: 'Marié',
      nombreEnfants: 2,
      bienSouhaite: 'Appartement A1 - Rue des Lilas',
      loyerPropose: 450000,
      dateCandidature: '2025-10-20',
      statutDossier: 'en_attente',
      score: 85,
      documentsManquants: [],
      avantages: [
        'Revenu stable et suffisant (ratio 53%)',
        'CDI depuis 4 ans',
        'Bonne solvabilité',
        'Références positives'
      ],
      risques: [
        'Aucun risque majeur identifié'
      ],
      commentaireGestionnaire: null
    },
    {
      id: 2,
      nom: 'Sophie Atangana',
      photo: 'https://ui-avatars.com/api/?name=Sophie+Atangana&background=EC4899&color=fff',
      telephone: '+237 677 888 999',
      email: 'sophie.atangana@email.com',
      dateNaissance: '1992-07-15',
      profession: 'Enseignante',
      employeur: 'Lycée Bilingue',
      revenuMensuel: 620000,
      situationFamiliale: 'Célibataire',
      nombreEnfants: 0,
      bienSouhaite: 'Studio B3 - Avenue Kennedy',
      loyerPropose: 300000,
      dateCandidature: '2025-10-18',
      statutDossier: 'approuvé',
      score: 90,
      documentsManquants: [],
      avantages: [
        'Excellent ratio revenus/loyer (48%)',
        'Fonctionnaire',
        'Dossier complet',
        'Aucun antécédent négatif'
      ],
      risques: [],
      commentaireGestionnaire: 'Excellent dossier. Candidature approuvée. Convocation pour signature contrat.'
    },
    {
      id: 3,
      nom: 'David Owona',
      photo: 'https://ui-avatars.com/api/?name=David+Owona&background=F59E0B&color=fff',
      telephone: '+237 699 222 333',
      email: 'david.owona@email.com',
      dateNaissance: '1995-11-08',
      profession: 'Développeur Web',
      employeur: 'Freelance',
      revenuMensuel: 480000,
      situationFamiliale: 'Célibataire',
      nombreEnfants: 0,
      bienSouhaite: 'Appartement C2 - Essos',
      loyerPropose: 400000,
      dateCandidature: '2025-10-22',
      statutDossier: 'en_attente',
      score: 65,
      documentsManquants: ['Bulletins de salaire', 'Attestation employeur'],
      avantages: [
        'Jeune professionnel dynamique',
        'Revenus déclarés corrects'
      ],
      risques: [
        'Statut freelance - revenus variables',
        'Ratio revenus/loyer limite (83%)',
        'Documents manquants',
        'Pas de références locatives'
      ],
      commentaireGestionnaire: 'Dossier à compléter. Demander garanties supplémentaires.'
    },
    {
      id: 4,
      nom: 'Élise Manga',
      photo: 'https://ui-avatars.com/api/?name=Elise+Manga&background=10B981&color=fff',
      telephone: '+237 655 777 888',
      email: 'elise.manga@email.com',
      dateNaissance: '1990-05-25',
      profession: 'Infirmière',
      revenuMensuel: 580000,
      employeur: 'Hôpital Central',
      situationFamiliale: 'Mariée',
      nombreEnfants: 1,
      bienSouhaite: 'Villa D1 - Bonapriso',
      loyerPropose: 750000,
      dateCandidature: '2025-10-15',
      statutDossier: 'refusé',
      score: 45,
      documentsManquants: ['Contrat de travail'],
      avantages: [
        'Profession stable',
        'Références positives employeur'
      ],
      risques: [
        'Ratio revenus/loyer trop élevé (129%)',
        'Revenus insuffisants pour le bien demandé',
        'Documents incomplets'
      ],
      commentaireGestionnaire: 'Dossier refusé. Revenus insuffisants pour ce bien. Proposition de biens moins chers envoyée.'
    },
    {
      id: 5,
      nom: 'Patrick Messi',
      photo: 'https://ui-avatars.com/api/?name=Patrick+Messi&background=8B5CF6&color=fff',
      telephone: '+237 670 123 456',
      email: 'patrick.messi@email.com',
      dateNaissance: '1985-12-10',
      profession: 'Cadre Commercial',
      employeur: 'Distribcom SA',
      revenuMensuel: 1200000,
      situationFamiliale: 'Marié',
      nombreEnfants: 3,
      bienSouhaite: 'Villa E5 - Bastos',
      loyerPropose: 680000,
      dateCandidature: '2025-10-25',
      statutDossier: 'approuvé',
      score: 95,
      documentsManquants: [],
      avantages: [
        'Revenus élevés (ratio 57%)',
        'Cadre senior',
        'Dossier exemplaire',
        'Excellentes références',
        'Caution importante'
      ],
      risques: [],
      commentaireGestionnaire: 'Candidat idéal. Dossier approuvé en priorité.'
    },
    {
      id: 6,
      nom: 'Claire Ebele',
      photo: 'https://ui-avatars.com/api/?name=Claire+Ebele&background=EF4444&color=fff',
      telephone: '+237 688 999 000',
      email: 'claire.ebele@email.com',
      dateNaissance: '1998-08-30',
      profession: 'Étudiante',
      employeur: 'N/A',
      revenuMensuel: 0,
      situationFamiliale: 'Célibataire',
      nombreEnfants: 0,
      bienSouhaite: 'Studio F2 - Ngoa-Ekele',
      loyerPropose: 250000,
      dateCandidature: '2025-10-19',
      statutDossier: 'en_attente',
      score: 50,
      documentsManquants: ['Justificatif revenus', 'Garant'],
      avantages: [
        'Parents garants solvables'
      ],
      risques: [
        'Aucun revenu personnel',
        'Statut étudiant',
        'Première location',
        'Garant nécessaire'
      ],
      commentaireGestionnaire: 'En attente dossier complet garant + engagement parents.'
    }
  ];

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getStatutBadge = (statut) => {
    const styles = {
      en_attente: 'bg-yellow-100 text-yellow-800',
      approuvé: 'bg-green-100 text-green-800',
      refusé: 'bg-red-100 text-red-800',
      incomplet: 'bg-orange-100 text-orange-800'
    };
    const icons = {
      en_attente: <Clock size={14} />,
      approuvé: <CheckCircle size={14} />,
      refusé: <XCircle size={14} />,
      incomplet: <AlertCircle size={14} />
    };
    const labels = {
      en_attente: 'En attente',
      approuvé: 'Approuvé',
      refusé: 'Refusé',
      incomplet: 'Incomplet'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[statut]}`}>
        {icons[statut]}
        {labels[statut]}
      </span>
    );
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 80) return 'bg-green-600';
    if (score >= 60) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  const getRatioLoyer = (revenu, loyer) => {
    if (revenu === 0) return 0;
    return ((loyer / revenu) * 100).toFixed(0);
  };

  const filteredCandidatures = candidatures.filter(c => {
    return filterStatut === 'tous' || c.statutDossier === filterStatut;
  });

  const stats = {
    total: candidatures.length,
    enAttente: candidatures.filter(c => c.statutDossier === 'en_attente').length,
    approuvés: candidatures.filter(c => c.statutDossier === 'approuvé').length,
    refusés: candidatures.filter(c => c.statutDossier === 'refusé').length
  };

  const handleApprouver = (id) => {
    alert('Candidature approuvée ! Un email de confirmation sera envoyé au candidat.');
  };

  const handleRefuser = (id) => {
    alert('Candidature refusée. Un email de notification sera envoyé au candidat.');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <Link href= '/Locataire' Name="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft size={20} />
            <span>Retour</span>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dossiers de Candidature</h1>
              <p className="text-gray-600">Gestion des demandes de location</p>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Candidatures</span>
              <FileText className="text-blue-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">En Attente</span>
              <Clock className="text-yellow-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-yellow-600">{stats.enAttente}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Approuvés</span>
              <CheckCircle className="text-green-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-green-600">{stats.approuvés}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Refusés</span>
              <XCircle className="text-red-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.refusés}</p>
          </div>
        </div>

        {/* Filtre */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Filtrer par statut:</span>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterStatut}
              onChange={(e) => setFilterStatut(e.target.value)}
            >
              <option value="tous">Tous</option>
              <option value="en_attente">En attente</option>
              <option value="approuvé">Approuvés</option>
              <option value="refusé">Refusés</option>
            </select>
          </div>
        </div>

        {/* Liste des candidatures */}
        <div className="space-y-4">
          {filteredCandidatures.map((candidat) => (
            <div key={candidat.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
              <div className="flex items-start gap-6">
                {/* Photo et score */}
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  <img 
                    src={candidat.photo} 
                    alt={candidat.nom}
                    className="w-20 h-20 rounded-full"
                  />
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${getScoreColor(candidat.score)}`}>
                      {candidat.score}
                    </div>
                    <div className="text-xs text-gray-500">Score</div>
                    <div className="w-20 h-2 bg-gray-200 rounded-full mt-2">
                      <div 
                        className={`h-full rounded-full ${getScoreBgColor(candidat.score)}`}
                        style={{ width: `${candidat.score}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Informations */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Colonne 1: Identité */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{candidat.nom}</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone size={14} />
                        <span>{candidat.telephone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail size={14} />
                        <span className="truncate">{candidat.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Briefcase size={14} />
                        <span>{candidat.profession}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <User size={14} />
                        <span>{candidat.situationFamiliale}</span>
                      </div>
                    </div>
                  </div>

                  {/* Colonne 2: Bien et finances */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Demande</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2 text-gray-600">
                        <Home size={14} className="mt-0.5" />
                        <span>{candidat.bienSouhaite}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Loyer:</span>
                        <p className="font-bold text-blue-600">{formatMontant(candidat.loyerPropose)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Revenu:</span>
                        <p className="font-semibold">{formatMontant(candidat.revenuMensuel)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Ratio:</span>
                        <p className={`font-semibold ${
                          getRatioLoyer(candidat.revenuMensuel, candidat.loyerPropose) <= 33 ? 'text-green-600' :
                          getRatioLoyer(candidat.revenuMensuel, candidat.loyerPropose) <= 50 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {getRatioLoyer(candidat.revenuMensuel, candidat.loyerPropose)}%
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600 text-xs">Candidature:</span>
                        <p className="text-xs">{formatDate(candidat.dateCandidature)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Colonne 3: Évaluation */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Évaluation</h4>
                    <div className="mb-3">
                      {getStatutBadge(candidat.statutDossier)}
                    </div>
                    
                    {candidat.documentsManquants.length > 0 && (
                      <div className="bg-orange-50 border border-orange-200 rounded p-2 mb-3">
                        <p className="text-xs font-semibold text-orange-800 mb-1">Documents manquants:</p>
                        <ul className="text-xs text-orange-700 list-disc list-inside">
                          {candidat.documentsManquants.map((doc, i) => (
                            <li key={i}>{doc}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {candidat.avantages.length > 0 && (
                      <div className="mb-2">
                        <p className="text-xs font-semibold text-green-800 mb-1">✓ Avantages:</p>
                        <ul className="text-xs text-gray-700 space-y-1">
                          {candidat.avantages.slice(0, 2).map((av, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-green-600">•</span>
                              <span>{av}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {candidat.risques.length > 0 && candidat.risques[0] !== 'Aucun risque majeur identifié' && (
                      <div>
                        <p className="text-xs font-semibold text-red-800 mb-1">⚠ Risques:</p>
                        <ul className="text-xs text-gray-700 space-y-1">
                          {candidat.risques.slice(0, 2).map((risque, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="text-red-600">•</span>
                              <span>{risque}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button 
                    onClick={() => setSelectedCandidat(candidat)}
                    className="px-4 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center gap-2"
                  >
                    <Eye size={16} />
                    Détails
                  </button>
                  
                  {candidat.statutDossier === 'en_attente' && (
                    <>
                      <button 
                        onClick={() => handleApprouver(candidat.id)}
                        className="px-4 py-2 bg-green-50 text-green-600 rounded hover:bg-green-100 flex items-center gap-2"
                      >
                        <ThumbsUp size={16} />
                        Approuver
                      </button>
                      <button 
                        onClick={() => handleRefuser(candidat.id)}
                        className="px-4 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 flex items-center gap-2"
                      >
                        <ThumbsDown size={16} />
                        Refuser
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Commentaire gestionnaire */}
              {candidat.commentaireGestionnaire && (
                <div className="mt-4 pt-4 border-t border-gray-200 bg-gray-50 rounded p-3">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Note gestionnaire: </span>
                    {candidat.commentaireGestionnaire}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredCandidatures.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">Aucune candidature trouvée</p>
          </div>
        )}

        {/* Modal Détails */}
        {selectedCandidat && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full p-6 max-h-screen overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedCandidat.photo} 
                    alt={selectedCandidat.nom}
                    className="w-20 h-20 rounded-full"
                  />
                  <div>
                    <h2 className="text-2xl font-bold">{selectedCandidat.nom}</h2>
                    <p className="text-gray-600">{selectedCandidat.profession}</p>
                    <div className="mt-2">{getStatutBadge(selectedCandidat.statutDossier)}</div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCandidat(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-bold mb-4">Informations Personnelles</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="text-gray-600">Téléphone</label>
                      <p className="font-semibold">{selectedCandidat.telephone}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Email</label>
                      <p className="font-semibold">{selectedCandidat.email}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Date de naissance</label>
                      <p className="font-semibold">{formatDate(selectedCandidat.dateNaissance)}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Situation familiale</label>
                      <p className="font-semibold">{selectedCandidat.situationFamiliale} - {selectedCandidat.nombreEnfants} enfant(s)</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-4">Informations Professionnelles</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <label className="text-gray-600">Profession</label>
                      <p className="font-semibold">{selectedCandidat.profession}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Employeur</label>
                      <p className="font-semibold">{selectedCandidat.employeur || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Revenu mensuel</label>
                      <p className="font-semibold text-green-600">{formatMontant(selectedCandidat.revenuMensuel)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-bold mb-4">Bien Souhaité</h3>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="font-semibold text-lg mb-2">{selectedCandidat.bienSouhaite}</p>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <label className="text-gray-600">Loyer proposé</label>
                      <p className="font-bold text-blue-600">{formatMontant(selectedCandidat.loyerPropose)}</p>
                    </div>
                    <div>
                      <label className="text-gray-600">Ratio revenus/loyer</label>
                      <p className={`font-bold ${
                        getRatioLoyer(selectedCandidat.revenuMensuel, selectedCandidat.loyerPropose) <= 33 ? 'text-green-600' :
                        getRatioLoyer(selectedCandidat.revenuMensuel, selectedCandidat.loyerPropose) <= 50 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {getRatioLoyer(selectedCandidat.revenuMensuel, selectedCandidat.loyerPropose)}%
                      </p>
                    </div>
                    <div>
                      <label className="text-gray-600">Score candidature</label>
                      <p className={`font-bold text-2xl ${getScoreColor(selectedCandidat.score)}`}>
                        {selectedCandidat.score}/100
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="text-lg font-bold text-green-900 mb-3">✓ Points Positifs</h3>
                  <ul className="space-y-2 text-sm">
                    {selectedCandidat.avantages.map((av, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                        <span>{av}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="text-lg font-bold text-red-900 mb-3">⚠ Points de Vigilance</h3>
                  <ul className="space-y-2 text-sm">
                    {selectedCandidat.risques.map((risque, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                        <span>{risque}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {selectedCandidat.documentsManquants.length > 0 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-bold text-orange-900 mb-3">📄 Documents Manquants</h3>
                  <ul className="space-y-1 text-sm">
                    {selectedCandidat.documentsManquants.map((doc, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <XCircle size={16} className="text-orange-600" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedCandidat.commentaireGestionnaire && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">💬 Commentaire Gestionnaire</h3>
                  <p className="text-sm text-gray-700">{selectedCandidat.commentaireGestionnaire}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedCandidat(null)}
                  className="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                >
                  Fermer
                </button>
                
                {selectedCandidat.statutDossier === 'en_attente' && (
                  <>
                    <button 
                      onClick={() => {
                        handleRefuser(selectedCandidat.id);
                        setSelectedCandidat(null);
                      }}
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
                    >
                      <ThumbsDown size={20} />
                      Refuser
                    </button>
                    <button 
                      onClick={() => {
                        handleApprouver(selectedCandidat.id);
                        setSelectedCandidat(null);
                      }}
                      className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                    >
                      <ThumbsUp size={20} />
                      Approuver
                    </button>
                  </>
                )}

                {selectedCandidat.statutDossier === 'approuvé' && (
                  <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                    <FileText size={20} />
                    Générer le contrat
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}