'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Home, Maximize, Bed, Bath, Calendar, DollarSign, User, Edit, Trash2, FileText, Image, Clock, CheckCircle, AlertCircle, Wrench } from 'lucide-react';

export default function DetailsBien() {
  const [activeTab, setActiveTab] = useState('infos');

  // Données du bien
  const bien = {
    id: 1,
    reference: 'BN-001',
    nom: 'Appartement Lumineux ',
    type: 'Appartement',
    adresse: 'Entrée général mambou',
    quartier: 'Bastos',
    ville: 'Yaoundé',
    surface: 85,
    chambres: 3,
    sallesBain: 2,
    parking: true,
    etage: 3,
    ascenseur: true,
    meuble: false,
    loyerMensuel: 450000,
    charges: 25000,
    caution: 900000,
    statut: 'loué',
    dateConstruction: '2018',
    dateAcquisition: '2020-03-15',
    valeurAcquisition: 45000000,
    description: 'Magnifique appartement de 3 chambres avec une vue imprenable sur la ville. Cuisine équipée, grande terrasse, proche de toutes commodités. Idéal pour famille ou professionnels.',
    equipements: [
      'Cuisine équipée',
      'Balcon/Terrasse',
      'Internet fibre',
      'Gardiennage 24h/24',
      'Groupe électrogène',
      'Eau courante',
      'Placards intégrés'
    ],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
    ],
    locataireActuel: {
      nom: 'Ndonfack elsa',
      telephone: '+237 690 123 456',
      email: 'elsandonfack@email.com',
      dateEntree: '2024-01-15',
      finContrat: '2026-01-14',
      dernierPaiement: '2025-09-28',
      statutPaiement: 'à_jour'
    },
    historique: [
      {
        id: 1,
        type: 'location',
        titre: 'Location - Ndonfack elsa',
        date: '2024-01-15',
        description: 'Début du contrat de location',
        statut: 'actif'
      },
      {
        id: 2,
        type: 'maintenance',
        titre: 'Réparation plomberie',
        date: '2024-03-20',
        description: 'Fuite robinet cuisine réparée',
        statut: 'terminé'
      },
      {
        id: 3,
        type: 'location',
        titre: 'Location - Marie Kamga',
        date: '2022-06-01',
        description: 'Contrat précédent (24 mois)',
        statut: 'terminé'
      },
      {
        id: 4,
        type: 'travaux',
        titre: 'Rénovation cuisine',
        date: '2022-03-10',
        description: 'Remplacement cuisine complète',
        statut: 'terminé'
      }
    ],
    documents: [
      {
        id: 1,
        nom: 'Titre de propriété',
        type: 'Juridique',
        date: '2020-03-15',
        taille: '2.4 MB'
      },
      {
        id: 2,
        nom: 'Plan architectural',
        type: 'Technique',
        date: '2020-03-15',
        taille: '5.1 MB'
      },
      {
        id: 3,
        nom: 'Contrat location actuel',
        type: 'Contrat',
        date: '2024-01-15',
        taille: '890 KB'
      },
      {
        id: 4,
        nom: 'État des lieux entrée',
        type: 'État des lieux',
        date: '2024-01-15',
        taille: '3.2 MB'
      },
      {
        id: 5,
        nom: 'Factures électricité 2024',
        type: 'Factures',
        date: '2024-10-01',
        taille: '450 KB'
      }
    ],
    maintenance: [
      {
        id: 1,
        titre: 'Climatisation chambre 1',
        description: 'Entretien annuel climatisation',
        priorite: 'moyenne',
        statut: 'planifié',
        datePrevu: '2025-11-15'
      },
      {
        id: 2,
        titre: 'Peinture salon',
        description: 'Retouche peinture après fuite',
        priorite: 'basse',
        statut: 'en_attente',
        datePrevu: null
      }
    ]
  };

  const [mainImage, setMainImage] = useState(bien.images[0]);

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const getStatutBadge = (statut) => {
    const styles = {
      loué: 'bg-green-100 text-green-800',
      disponible: 'bg-blue-100 text-blue-800',
      maintenance: 'bg-orange-100 text-orange-800'
    };
    const labels = {
      loué: 'Loué',
      disponible: 'Disponible',
      maintenance: 'En maintenance'
    };
    return (
      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles[statut]}`}>
        {labels[statut]}
      </span>
    );
  };

  const getPrioriteBadge = (priorite) => {
    const styles = {
      haute: 'bg-red-100 text-red-800',
      moyenne: 'bg-yellow-100 text-yellow-800',
      basse: 'bg-blue-100 text-blue-800'
    };
    const labels = {
      haute: 'Haute',
      moyenne: 'Moyenne',
      basse: 'Basse'
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${styles[priorite]}`}>
        {labels[priorite]}
      </span>
    );
  };

  const getStatutMaintenanceBadge = (statut) => {
    const styles = {
      planifié: 'bg-blue-100 text-blue-800',
      en_cours: 'bg-yellow-100 text-yellow-800',
      terminé: 'bg-green-100 text-green-800',
      en_attente: 'bg-gray-100 text-gray-800'
    };
    const labels = {
      planifié: 'Planifié',
      en_cours: 'En cours',
      terminé: 'Terminé',
      en_attente: 'En attente'
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${styles[statut]}`}>
        {labels[statut]}
      </span>
    );
  };

  const getHistoriqueIcon = (type) => {
    const icons = {
      location: <User size={20} className="text-blue-600" />,
      maintenance: <Wrench size={20} className="text-orange-600" />,
      travaux: <Home size={20} className="text-purple-600" />
    };
    return icons[type] || <Clock size={20} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête avec retour */}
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
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{bien.nom}</h1>
                {getStatutBadge(bien.statut)}
              </div>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin size={18} />
                  <span>{bien.adresse}, {bien.quartier}, {bien.ville}</span>
                </div>
                <span className="text-sm bg-gray-200 px-3 py-1 rounded">Réf: {bien.reference}</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                <Edit size={18} />
                Modifier
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                <Trash2 size={18} />
                Supprimer
              </button>
            </div>
          </div>
        </div>

        {/* Galerie photos */}
        <div className="bg-white rounded-lg shadow mb-6 p-6">
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-3">
              <img 
                src={mainImage} 
                alt={bien.nom}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            <div className="grid grid-cols-1 gap-4">
              {bien.images.slice(0, 3).map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-28 object-cover rounded-lg cursor-pointer hover:opacity-75 transition"
                  onClick={() => setMainImage(img)}
                />
              ))}
              {bien.images.length > 3 && (
                <div className="relative h-28 bg-gray-200 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-300">
                  <Image size={24} className="text-gray-600" />
                  <span className="absolute text-sm font-semibold text-gray-700">+{bien.images.length - 3} photos</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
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
                Informations
              </button>
              <button
                onClick={() => setActiveTab('locataire')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'locataire'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Locataire Actuel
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
                onClick={() => setActiveTab('maintenance')}
                className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                  activeTab === 'maintenance'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Maintenance
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Tab Informations */}
            {activeTab === 'infos' && (
              <div className="space-y-6">
                {/* Caractéristiques principales */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Caractéristiques</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Maximize size={18} />
                        <span className="text-sm">Surface</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{bien.surface} m²</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Bed size={18} />
                        <span className="text-sm">Chambres</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{bien.chambres}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Bath size={18} />
                        <span className="text-sm">Salles de bain</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{bien.sallesBain}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Home size={18} />
                        <span className="text-sm">Étage</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{bien.etage}</p>
                    </div>
                  </div>
                </div>

                {/* Informations financières */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Informations Financières</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <span className="text-sm text-gray-600">Loyer mensuel</span>
                      <p className="text-2xl font-bold text-blue-600">{formatMontant(bien.loyerMensuel)}</p>
                    </div>
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <span className="text-sm text-gray-600">Charges mensuelles</span>
                      <p className="text-2xl font-bold text-gray-900">{formatMontant(bien.charges)}</p>
                    </div>
                    <div className="border border-gray-200 p-4 rounded-lg">
                      <span className="text-sm text-gray-600">Caution exigée</span>
                      <p className="text-2xl font-bold text-gray-900">{formatMontant(bien.caution)}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Description</h3>
                  <p className="text-gray-700 leading-relaxed">{bien.description}</p>
                </div>

                {/* Équipements */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Équipements</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {bien.equipements.map((eq, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle size={18} className="text-green-600" />
                        <span>{eq}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Informations complémentaires */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Autres Informations</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Type de bien:</span>
                      <span className="ml-2 font-semibold">{bien.type}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Date de construction:</span>
                      <span className="ml-2 font-semibold">{bien.dateConstruction}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Date d'acquisition:</span>
                      <span className="ml-2 font-semibold">{formatDate(bien.dateAcquisition)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Valeur d'acquisition:</span>
                      <span className="ml-2 font-semibold">{formatMontant(bien.valeurAcquisition)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Parking:</span>
                      <span className="ml-2 font-semibold">{bien.parking ? 'Oui' : 'Non'}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Ascenseur:</span>
                      <span className="ml-2 font-semibold">{bien.ascenseur ? 'Non' : 'Non'}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Meublé:</span>
                      <span className="ml-2 font-semibold">{bien.meuble ? 'Oui' : 'Non'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Locataire Actuel */}
            {activeTab === 'locataire' && bien.locataireActuel && (
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{bien.locataireActuel.nom}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <User size={18} />
                        <span>{bien.locataireActuel.telephone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <User size={18} />
                        <span>{bien.locataireActuel.email}</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Voir profil complet
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-gray-200 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Calendar size={18} />
                      <span className="text-sm">Date d'entrée</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{formatDate(bien.locataireActuel.dateEntree)}</p>
                  </div>
                  <div className="border border-gray-200 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <Calendar size={18} />
                      <span className="text-sm">Fin de contrat</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{formatDate(bien.locataireActuel.finContrat)}</p>
                  </div>
                  <div className="border border-gray-200 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <DollarSign size={18} />
                      <span className="text-sm">Dernier paiement</span>
                    </div>
                    <p className="text-lg font-bold text-gray-900">{formatDate(bien.locataireActuel.dernierPaiement)}</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={24} />
                    <div>
                      <p className="font-semibold text-green-900">Paiements à jour</p>
                      <p className="text-sm text-green-700">Le locataire est à jour dans ses paiements</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Historique */}
            {activeTab === 'historique' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Historique du Bien</h3>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  {bien.historique.map((item) => (
                    <div key={item.id} className="relative pl-12 pb-8">
                      <div className="absolute left-0 w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center">
                        {getHistoriqueIcon(item.type)}
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-bold text-gray-900">{item.titre}</h4>
                          <span className="text-sm text-gray-600">{formatDate(item.date)}</span>
                        </div>
                        <p className="text-gray-700 text-sm mb-2">{item.description}</p>
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.statut === 'actif' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {item.statut === 'actif' ? 'Actif' : 'Terminé'}
                        </span>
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
                  <h3 className="text-xl font-bold">Documents</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <FileText size={18} />
                    Ajouter un document
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {bien.documents.map((doc) => (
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
                      <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                        Télécharger
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Maintenance */}
            {activeTab === 'maintenance' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Demandes de Maintenance</h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                    <Wrench size={18} />
                    Nouvelle demande
                  </button>
                </div>
                {bien.maintenance.length > 0 ? (
                  <div className="space-y-3">
                    {bien.maintenance.map((item) => (
                      <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-bold text-gray-900">{item.titre}</h4>
                            <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                          </div>
                          <div className="flex gap-2">
                            {getPrioriteBadge(item.priorite)}
                            {getStatutMaintenanceBadge(item.statut)}
                          </div>
                        </div>
                        {item.datePrevu && (
                          <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                            <Calendar size={16} />
                            <span>Prévu le: {formatDate(item.datePrevu)}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <Wrench size={48} className="mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">Aucune demande de maintenance</p>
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