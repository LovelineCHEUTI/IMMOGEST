'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, User, Home, Calendar, DollarSign, AlertCircle, CheckCircle, XCircle, Eye, Download, Filter, TrendingDown } from 'lucide-react';

export default function LocatairesSortants() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRaison, setFilterRaison] = useState('tous');
  const [filterAnnee, setFilterAnnee] = useState('tous');
  const [selectedLocataire, setSelectedLocataire] = useState(null);

  const locatairesSortis = [
    {
      id: 1,
      nom: 'Marie Kamga',
      photo: 'https://ui-avatars.com/api/?name=Marie+Kamga&background=10B981&color=fff',
      telephone: '+237 677 234 567',
      email: 'marie.kamga@email.com',
      bien: 'Studio B3 - Avenue Kennedy',
      quartier: 'Akwa',
      dateEntree: '2022-06-01',
      dateSortie: '2023-12-15',
      dureeLocation: 18,
      loyerMensuel: 300000,
      totalPaye: 5400000,
      raisonDepart: 'Fin contrat naturelle',
      categorieRaison: 'fin_contrat',
      cautionRestituee: 600000,
      cautionRetenue: 0,
      dernierPaiement: '2023-12-01',
      retards: 0,
      incidents: 0,
      etatDesLieuxSortie: 'Excellent',
      noteGlobale: 5,
      commentaireGestionnaire: 'Excellente locataire. Très respectueuse du bien. Recommandable.'
    },
    {
      id: 2,
      nom: 'Pierre Nkomo',
      photo: 'https://ui-avatars.com/api/?name=Pierre+Nkomo&background=6366F1&color=fff',
      telephone: '+237 699 876 543',
      email: 'pierre.nkomo@email.com',
      bien: 'Appartement C2 - Rue Joss',
      quartier: 'Bonanjo',
      dateEntree: '2021-03-15',
      dateSortie: '2023-09-30',
      dureeLocation: 30,
      loyerMensuel: 520000,
      totalPaye: 15600000,
      raisonDepart: 'Mutation professionnelle',
      categorieRaison: 'mutation',
      cautionRestituee: 940000,
      cautionRetenue: 100000,
      dernierPaiement: '2023-09-01',
      retards: 2,
      incidents: 1,
      etatDesLieuxSortie: 'Bon',
      noteGlobale: 4,
      commentaireGestionnaire: 'Bon locataire. Petite retenue pour réparation porte chambre.'
    },
    {
      id: 3,
      nom: 'Aminata Diallo',
      photo: 'https://ui-avatars.com/api/?name=Aminata+Diallo&background=EC4899&color=fff',
      telephone: '+237 655 321 987',
      email: 'aminata.diallo@email.com',
      bien: 'Villa D1 - Bonapriso',
      quartier: 'Bonapriso',
      dateEntree: '2020-01-10',
      dateSortie: '2023-06-30',
      dureeLocation: 42,
      loyerMensuel: 750000,
      totalPaye: 31500000,
      raisonDepart: 'Achat propriété',
      categorieRaison: 'achat',
      cautionRestituee: 1500000,
      cautionRetenue: 0,
      dernierPaiement: '2023-06-01',
      retards: 0,
      incidents: 0,
      etatDesLieuxSortie: 'Excellent',
      noteGlobale: 5,
      commentaireGestionnaire: 'Locataire exemplaire. Aucun problème durant tout le bail.'
    },
    {
      id: 4,
      nom: 'Jacques Fotso',
      photo: 'https://ui-avatars.com/api/?name=Jacques+Fotso&background=F59E0B&color=fff',
      telephone: '+237 670 456 123',
      email: 'jacques.fotso@email.com',
      bien: 'Appartement E3 - Bastos',
      quartier: 'Bastos',
      dateEntree: '2022-08-01',
      dateSortie: '2023-05-15',
      dureeLocation: 9,
      loyerMensuel: 480000,
      totalPaye: 4320000,
      raisonDepart: 'Résiliation anticipée',
      categorieRaison: 'resiliation',
      cautionRestituee: 720000,
      cautionRetenue: 240000,
      dernierPaiement: '2023-05-01',
      retards: 5,
      incidents: 3,
      etatDesLieuxSortie: 'Moyen',
      noteGlobale: 2,
      commentaireGestionnaire: 'Plusieurs retards de paiement. Dégradations constatées (peinture, carrelage).'
    },
    {
      id: 5,
      nom: 'Sylvie Mbarga',
      photo: 'https://ui-avatars.com/api/?name=Sylvie+Mbarga&background=8B5CF6&color=fff',
      telephone: '+237 688 234 567',
      email: 'sylvie.mbarga@email.com',
      bien: 'Studio F2 - Essos',
      quartier: 'Essos',
      dateEntree: '2021-11-01',
      dateSortie: '2023-10-31',
      dureeLocation: 24,
      loyerMensuel: 280000,
      totalPaye: 6720000,
      raisonDepart: 'Fin contrat naturelle',
      categorieRaison: 'fin_contrat',
      cautionRestituee: 560000,
      cautionRetenue: 0,
      dernierPaiement: '2023-10-01',
      retards: 1,
      incidents: 0,
      etatDesLieuxSortie: 'Très bon',
      noteGlobale: 4,
      commentaireGestionnaire: 'Bonne locataire. Un seul retard de paiement en 2 ans.'
    },
    {
      id: 6,
      nom: 'Robert Essomba',
      photo: 'https://ui-avatars.com/api/?name=Robert+Essomba&background=EF4444&color=fff',
      telephone: '+237 699 111 222',
      email: 'robert.essomba@email.com',
      bien: 'Appartement G4 - Bali',
      quartier: 'Bali',
      dateEntree: '2022-02-01',
      dateSortie: '2023-03-15',
      dureeLocation: 13,
      loyerMensuel: 400000,
      totalPaye: 5200000,
      raisonDepart: 'Impayés - Expulsion',
      categorieRaison: 'impayes',
      cautionRestituee: 0,
      cautionRetenue: 800000,
      dernierPaiement: '2023-01-05',
      retards: 8,
      incidents: 5,
      etatDesLieuxSortie: 'Mauvais',
      noteGlobale: 1,
      commentaireGestionnaire: 'Nombreux impayés. Procédure judiciaire engagée. Dégradations importantes.'
    }
  ];

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getRaisonBadge = (categorie) => {
    const styles = {
      fin_contrat: 'bg-blue-100 text-blue-800',
      mutation: 'bg-purple-100 text-purple-800',
      achat: 'bg-green-100 text-green-800',
      resiliation: 'bg-orange-100 text-orange-800',
      impayes: 'bg-red-100 text-red-800',
      autre: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      fin_contrat: 'Fin de contrat',
      mutation: 'Mutation',
      achat: 'Achat',
      resiliation: 'Résiliation',
      impayes: 'Impayés',
      autre: 'Autre'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[categorie]}`}>
        {labels[categorie]}
      </span>
    );
  };

  const getEtatBadge = (etat) => {
    const styles = {
      'Excellent': 'bg-green-100 text-green-800',
      'Très bon': 'bg-green-100 text-green-800',
      'Bon': 'bg-blue-100 text-blue-800',
      'Moyen': 'bg-orange-100 text-orange-800',
      'Mauvais': 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[etat]}`}>
        {etat}
      </span>
    );
  };

  const getStarRating = (note) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <span key={star} className={star <= note ? 'text-yellow-500' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const getAnnees = () => {
    const years = [...new Set(locatairesSortis.map(l => new Date(l.dateSortie).getFullYear()))];
    return years.sort((a, b) => b - a);
  };

  const filteredLocataires = locatairesSortis.filter(l => {
    const matchSearch = l.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       l.bien.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       l.quartier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRaison = filterRaison === 'tous' || l.categorieRaison === filterRaison;
    const matchAnnee = filterAnnee === 'tous' || new Date(l.dateSortie).getFullYear().toString() === filterAnnee;
    return matchSearch && matchRaison && matchAnnee;
  });

  const stats = {
    total: locatairesSortis.length,
    finContrat: locatairesSortis.filter(l => l.categorieRaison === 'fin_contrat').length,
    problematiques: locatairesSortis.filter(l => l.categorieRaison === 'impayes' || l.noteGlobale <= 2).length,
    cautionRetenue: locatairesSortis.reduce((sum, l) => sum + l.cautionRetenue, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <Link href='/Locataire' class="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft size={20} />
            <span>Retour à la liste des locataires</span>
          </Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Locataires Sortants</h1>
              <p className="text-gray-600">Historique des anciens locataires</p>
            </div>
            
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
              <Download size={18} />
              Exporter
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Sortis</span>
              <TrendingDown className="text-gray-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Fin de Contrat</span>
              <CheckCircle className="text-blue-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-blue-600">{stats.finContrat}</p>
            <p className="text-xs text-gray-500 mt-1">Sorties normales</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Problématiques</span>
              <AlertCircle className="text-red-600" size={20} />
            </div>
            <p className="text-3xl font-bold text-red-600">{stats.problematiques}</p>
            <p className="text-xs text-gray-500 mt-1">Impayés ou litiges</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Cautions Retenues</span>
              <DollarSign className="text-orange-600" size={20} />
            </div>
            <p className="text-xl font-bold text-orange-600">{formatMontant(stats.cautionRetenue)}</p>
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
                  placeholder="Rechercher par nom, bien, quartier..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterRaison}
                onChange={(e) => setFilterRaison(e.target.value)}
              >
                <option value="tous">Toutes raisons</option>
                <option value="fin_contrat">Fin de contrat</option>
                <option value="mutation">Mutation</option>
                <option value="achat">Achat</option>
                <option value="resiliation">Résiliation</option>
                <option value="impayes">Impayés</option>
              </select>

              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterAnnee}
                onChange={(e) => setFilterAnnee(e.target.value)}
              >
                <option value="tous">Toutes années</option>
                {getAnnees().map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Liste des locataires sortants */}
        <div className="space-y-4">
          {filteredLocataires.map((locataire) => (
            <div key={locataire.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
              <div className="flex items-start gap-6">
                {/* Photo */}
                <img 
                  src={locataire.photo} 
                  alt={locataire.nom}
                  className="w-20 h-20 rounded-full flex-shrink-0"
                />

                {/* Informations principales */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6">
                  {/* Colonne 1: Identité */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{locataire.nom}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <User size={14} />
                        <span>{locataire.telephone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Home size={14} />
                        <span>{locataire.bien}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      {getStarRating(locataire.noteGlobale)}
                    </div>
                  </div>

                  {/* Colonne 2: Dates et durée */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Période</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Entrée:</span>
                        <p className="font-semibold">{formatDate(locataire.dateEntree)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Sortie:</span>
                        <p className="font-semibold">{formatDate(locataire.dateSortie)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Durée:</span>
                        <p className="font-semibold">{locataire.dureeLocation} mois</p>
                      </div>
                    </div>
                  </div>

                  {/* Colonne 3: Finances */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Finances</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-600">Total payé:</span>
                        <p className="font-semibold text-green-600">{formatMontant(locataire.totalPaye)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Caution restituée:</span>
                        <p className="font-semibold">{formatMontant(locataire.cautionRestituee)}</p>
                      </div>
                      {locataire.cautionRetenue > 0 && (
                        <div>
                          <span className="text-gray-600">Retenue:</span>
                          <p className="font-semibold text-red-600">{formatMontant(locataire.cautionRetenue)}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Colonne 4: Évaluation */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Évaluation</h4>
                    <div className="space-y-3">
                      {getRaisonBadge(locataire.categorieRaison)}
                      {getEtatBadge(locataire.etatDesLieuxSortie)}
                      
                      <div className="text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <AlertCircle size={14} />
                          <span>{locataire.retards} retard(s)</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <XCircle size={14} />
                          <span>{locataire.incidents} incident(s)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <button 
                    onClick={() => setSelectedLocataire(locataire)}
                    className="px-4 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center gap-2 whitespace-nowrap"
                  >
                    <Eye size={16} />
                    Détails
                  </button>
                </div>
              </div>

              {/* Commentaire gestionnaire */}
              {locataire.commentaireGestionnaire && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-700 italic">
                    <span className="font-semibold">Note: </span>
                    {locataire.commentaireGestionnaire}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredLocataires.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <User size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">Aucun locataire sortant trouvé</p>
            <p className="text-gray-400 text-sm">Essayez de modifier vos filtres</p>
          </div>
        )}

        {/* Modal Détails (optionnel) */}
        {selectedLocataire && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full p-6 max-h-screen overflow-y-auto">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedLocataire.photo} 
                    alt={selectedLocataire.nom}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <h2 className="text-2xl font-bold">{selectedLocataire.nom}</h2>
                    <p className="text-gray-600">{selectedLocataire.bien}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedLocataire(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Raison du départ</label>
                    <p className="font-semibold">{selectedLocataire.raisonDepart}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">État des lieux sortie</label>
                    <div className="mt-1">{getEtatBadge(selectedLocataire.etatDesLieuxSortie)}</div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Loyer mensuel</label>
                    <p className="font-semibold">{formatMontant(selectedLocataire.loyerMensuel)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Total payé</label>
                    <p className="font-semibold text-green-600">{formatMontant(selectedLocataire.totalPaye)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Retards de paiement</label>
                    <p className="font-semibold">{selectedLocataire.retards}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Incidents</label>
                    <p className="font-semibold">{selectedLocataire.incidents}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-600 block mb-2">Note globale</label>
                  {getStarRating(selectedLocataire.noteGlobale)}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">Commentaire du gestionnaire</h3>
                  <p className="text-sm text-gray-700">{selectedLocataire.commentaireGestionnaire}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button 
                  onClick={() => setSelectedLocataire(null)}
                  className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}