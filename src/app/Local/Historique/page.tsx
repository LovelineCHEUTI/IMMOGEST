'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Wrench, Home, DollarSign, FileText, Filter, Download, Search, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function HistoriqueBien() {
  const [filterType, setFilterType] = useState('tous');
  const [filterYear, setFilterYear] = useState('tous');
  const [searchTerm, setSearchTerm] = useState('');

  const bien = {
    reference: 'BN-001',
    nom: 'Appartement Lumineux ',
    adresse: 'Entrée générale mambou, Bastos, Yaoundé'
  };

  const historique = [
    {
      id: 1,
      date: '2025-10-15',
      type: 'paiement',
      categorie: 'Paiement',
      titre: 'Paiement loyer octobre 2025',
      description: 'Loyer mensuel reçu de Ndonfack elsa',
      montant: 450000,
      acteur: 'Ndonfack elsa',
      statut: 'terminé',
      details: 'Mobile money- Reçu #2025-10-001'
    },
    {
      id: 2,
      date: '2025-09-28',
      type: 'paiement',
      categorie: 'Paiement',
      titre: 'Paiement loyer septembre 2025',
      description: 'Loyer mensuel reçu de Ndonfack elsa',
      montant: 450000,
      acteur: 'Ndonfack elsa',
      statut: 'terminé',
      details: 'Orange money#2025-09-001'
    },
    {
      id: 3,
      date: '2025-08-20',
      type: 'maintenance',
      categorie: 'Maintenance',
      titre: 'Réparation climatisation',
      description: 'Entretien et recharge gaz climatisation chambre principale',
      montant: 75000,
      acteur: 'Ets CLIM Services',
      statut: 'terminé',
      details: 'Intervention effectuée par technicien certifié'
    },
    {
      id: 4,
      date: '2025-07-10',
      type: 'maintenance',
      categorie: 'Maintenance',
      titre: 'Plomberie - Fuite robinet cuisine',
      description: 'Remplacement robinet cuisine défectueux',
      montant: 35000,
      acteur: 'Plomberie Moderne',
      statut: 'terminé',
      details: 'Pièces et main d\'œuvre incluses'
    },
    {
      id: 5,
      date: '2025-06-15',
      type: 'inspection',
      categorie: 'Inspection',
      titre: 'Inspection trimestrielle',
      description: 'Visite de contrôle état général du bien',
      montant: 0,
      acteur: 'Gestionnaire IMMOGEST',
      statut: 'terminé',
      details: 'Aucun problème détecté - Rapport disponible'
    },
    {
      id: 6,
      date: '2025-05-22',
      type: 'travaux',
      categorie: 'Travaux',
      titre: 'Peinture salon et couloir',
      description: 'Rafraîchissement peinture suite à demande locataire',
      montant: 180000,
      acteur: 'Peinture Pro SARL',
      statut: 'terminé',
      details: 'Peinture acrylique haute qualité - 3 jours de travaux'
    },
    {
      id: 7,
      date: '2025-03-20',
      type: 'maintenance',
      categorie: 'Maintenance',
      titre: 'Réparation portail électrique',
      description: 'Dépannage moteur portail entrée',
      montant: 95000,
      acteur: 'Automatismes du Cameroun',
      statut: 'terminé',
      details: 'Remplacement moteur + programmation télécommandes'
    },
    {
      id: 8,
      date: '2024-12-30',
      type: 'inspection',
      categorie: 'Inspection',
      titre: 'Inspection annuelle',
      description: 'Contrôle complet du bien - fin d\'année',
      montant: 0,
      acteur: 'Gestionnaire IMMOGEST',
      statut: 'terminé',
      details: 'État général: Très bon - Rapport complet disponible'
    },
    {
      id: 9,
      date: '2024-11-15',
      type: 'travaux',
      categorie: 'Travaux',
      titre: 'Installation nouveau chauffe-eau',
      description: 'Remplacement ancien chauffe-eau défectueux',
      montant: 250000,
      acteur: 'Électro Plus',
      statut: 'terminé',
      details: 'Chauffe-eau 200L avec garantie 5 ans'
    },
    {
      id: 10,
      date: '2024-09-10',
      type: 'incident',
      categorie: 'Incident',
      titre: 'Fuite d\'eau salle de bain',
      description: 'Dégât des eaux suite à fuite canalisation',
      montant: 0,
      acteur: 'Ndonfack elsa(signalement)',
      statut: 'résolu',
      details: 'Intervention urgence - Dégâts mineurs'
    },
    {
      id: 11,
      date: '2024-08-01',
      type: 'paiement',
      categorie: 'Paiement',
      titre: 'Paiement loyer août 2024',
      description: 'Loyer mensuel reçu de Ndonfack elsa',
      montant: 450000,
      acteur: 'Ndonfack elsa',
      statut: 'terminé',
      details: 'Mobile money'
    },
    {
      id: 12,
      date: '2024-06-30',
      type: 'contrat',
      categorie: 'Contrat',
      titre: 'Renouvellement contrat',
      description: 'Reconduction contrat location pour 24 mois',
      montant: 0,
      acteur: 'Ndonfack elsa',
      statut: 'actif',
      details: 'Nouveau contrat signé - Échéance: 30/06/2026'
    },
    {
      id: 13,
      date: '2024-01-15',
      type: 'contrat',
      categorie: 'Contrat',
      titre: 'Début location - Ndonfack elsa',
      description: 'Signature contrat de location 24 mois',
      montant: 900000,
      acteur: 'Ndonfack elsa',
      statut: 'actif',
      details: 'Caution versée + Premier loyer payé'
    },
    {
      id: 14,
      date: '2023-12-20',
      type: 'disponibilite',
      categorie: 'Disponibilité',
      titre: 'Bien disponible à la location',
      description: 'Fin contrat précédent - Bien remis en location',
      montant: 0,
      acteur: 'Gestionnaire IMMOGEST',
      statut: 'terminé',
      details: 'État des lieux sortie effectué'
    },
    {
      id: 15,
      date: '2023-12-15',
      type: 'contrat',
      categorie: 'Contrat',
      titre: 'Fin location - Marie Kamga',
      description: 'Résiliation contrat - Départ locataire',
      montant: 0,
      acteur: 'Marie Kamga',
      statut: 'terminé',
      details: 'Caution restituée intégralement'
    }
  ];

  const getTypeIcon = (type) => {
    const icons = {
      paiement: <DollarSign size={20} className="text-green-600" />,
      maintenance: <Wrench size={20} className="text-orange-600" />,
      travaux: <Home size={20} className="text-purple-600" />,
      contrat: <FileText size={20} className="text-blue-600" />,
      inspection: <Search size={20} className="text-cyan-600" />,
      incident: <AlertCircle size={20} className="text-red-600" />,
      disponibilite: <CheckCircle size={20} className="text-gray-600" />
    };
    return icons[type] || <Clock size={20} />;
  };

  const getTypeColor = (type) => {
    const colors = {
      paiement: 'bg-green-100 border-green-300',
      maintenance: 'bg-orange-100 border-orange-300',
      travaux: 'bg-purple-100 border-purple-300',
      contrat: 'bg-blue-100 border-blue-300',
      inspection: 'bg-cyan-100 border-cyan-300',
      incident: 'bg-red-100 border-red-300',
      disponibilite: 'bg-gray-100 border-gray-300'
    };
    return colors[type] || 'bg-gray-100 border-gray-300';
  };

  const getStatutBadge = (statut) => {
    const styles = {
      terminé: 'bg-green-100 text-green-800',
      actif: 'bg-blue-100 text-blue-800',
      résolu: 'bg-green-100 text-green-800',
      en_cours: 'bg-yellow-100 text-yellow-800',
      annulé: 'bg-red-100 text-red-800'
    };
    const icons = {
      terminé: <CheckCircle size={14} />,
      actif: <Clock size={14} />,
      résolu: <CheckCircle size={14} />,
      en_cours: <Clock size={14} />,
      annulé: <XCircle size={14} />
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 ${styles[statut]}`}>
        {icons[statut]}
        {statut.charAt(0).toUpperCase() + statut.slice(1)}
      </span>
    );
  };

  const formatMontant = (montant) => {
    if (montant === 0) return '-';
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getYears = () => {
    const years = [...new Set(historique.map(h => new Date(h.date).getFullYear()))];
    return years.sort((a, b) => b - a);
  };

  const filteredHistorique = historique.filter(h => {
    const matchType = filterType === 'tous' || h.type === filterType;
    const matchYear = filterYear === 'tous' || new Date(h.date).getFullYear().toString() === filterYear;
    const matchSearch = h.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       h.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       h.acteur.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchYear && matchSearch;
  });

  const stats = {
    totalEvenements: historique.length,
    paiements: historique.filter(h => h.type === 'paiement').reduce((sum, h) => sum + h.montant, 0),
    depenses: historique.filter(h => ['maintenance', 'travaux'].includes(h.type)).reduce((sum, h) => sum + h.montant, 0),
    maintenance: historique.filter(h => h.type === 'maintenance').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6">
          <Link 
  href="/Locaux" // Le chemin vers votre page Locaux
  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
>
  <ArrowLeft size={20} />
  <span>Retour à la liste des biens</span>
</Link>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Historique Complet</h1>
              <p className="text-gray-600">{bien.nom}</p>
              <p className="text-sm text-gray-500">{bien.adresse} • Réf: {bien.reference}</p>
            </div>
            
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
              <Download size={18} />
              Exporter PDF
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Événements</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalEvenements}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Calendar className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Paiements</p>
                <p className="text-xl font-bold text-green-600">{formatMontant(stats.paiements)}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Dépenses</p>
                <p className="text-xl font-bold text-red-600">{formatMontant(stats.depenses)}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <Wrench className="text-red-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Interventions</p>
                <p className="text-3xl font-bold text-orange-600">{stats.maintenance}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Wrench className="text-orange-600" size={24} />
              </div>
            </div>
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
                  placeholder="Rechercher dans l'historique..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="tous">Tous types</option>
                <option value="paiement">Paiements</option>
                <option value="maintenance">Maintenance</option>
                <option value="travaux">Travaux</option>
                <option value="contrat">Contrats</option>
                <option value="inspection">Inspections</option>
                <option value="incident">Incidents</option>
              </select>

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
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">Chronologie des Événements</h2>
          
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            
            {filteredHistorique.map((event, index) => (
              <div key={event.id} className="relative pl-16 pb-10 last:pb-0">
                {/* Icon */}
                <div className={`absolute left-0 w-12 h-12 rounded-full border-2 flex items-center justify-center ${getTypeColor(event.type)}`}>
                  {getTypeIcon(event.type)}
                </div>

                {/* Date badge */}
                <div className="absolute left-16 -top-1 text-xs text-gray-500 font-semibold">
                  {formatDate(event.date)}
                </div>

                {/* Content */}
                <div className="bg-gray-50 rounded-lg p-5 mt-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{event.titre}</h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                          {event.categorie}
                        </span>
                        {getStatutBadge(event.statut)}
                      </div>
                      <p className="text-gray-700 mb-2">{event.description}</p>
                      <p className="text-sm text-gray-500 italic">{event.details}</p>
                    </div>
                    
                    {event.montant > 0 && (
                      <div className="text-right ml-4">
                        <p className="text-sm text-gray-600">Montant</p>
                        <p className={`text-xl font-bold ${
                          event.type === 'paiement' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {event.type === 'paiement' ? '+' : '-'} {formatMontant(event.montant)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-3 pt-3 border-t border-gray-200">
                    <User size={16} />
                    <span className="font-semibold">{event.acteur}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredHistorique.length === 0 && (
            <div className="text-center py-12">
              <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">Aucun événement trouvé</p>
              <p className="text-gray-400 text-sm">Essayez de modifier vos filtres</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}