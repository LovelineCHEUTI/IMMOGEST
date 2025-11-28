'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Plus, Home, Building2, MapPin, DollarSign, User, Edit, Eye } from 'lucide-react';

export default function ListeBiens() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('tous');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [showAddBien, setShowAddBien] = useState(false);

  const [biens, setBiens] = useState([
    {
      id: 1,
      reference: 'BN-001',
      nom: 'Appartement Lumineux ',
      type: 'appartement',
      adresse: '15 Rue des Lilas, Yaoundé',
      quartier: 'Bastos',
      surface: 85,
      chambres: 3,
      sallesBain: 2,
      loyerMensuel: 450000,
      statut: 'loué',
      locataire: 'Ndonfack elsa',
      dateOccupation: '2024-01-15',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'
    },
    {
      id: 2,
      reference: 'BN-002',
      nom: 'Studio Moderne Awae',
      type: 'studio',
      adresse: 'awae, yaoundé',
      quartier: 'Monti',
      surface: 35,
      chambres: 1,
      sallesBain: 1,
      loyerMensuel: 300000,
      statut: 'loué',
      locataire: 'Ateba Victor',
      dateOccupation: '2024-03-01',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400'
    },
    {
      id: 3,
      reference: 'BN-003',
      nom: 'Appartement moderne',
      type: 'Appartement',
      adresse: 'Mvobie',
      quartier: 'Mvobie',
      surface: 250,
      chambres: "",
      sallesBain: 4,
      loyerMensuel: 850000,
      statut: 'disponible',
      locataire: null,
      dateOccupation: null,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'
    }
  ]);

  const [newBien, setNewBien] = useState({
    reference: '',
    nom: '',
    type: 'appartement',
    adresse: '',
    quartier: '',
    surface: '',
    chambres: '',
    sallesBain: '',
    loyerMensuel: ''
  });

  const statutLabels: any = {
    loué: 'Loué',
    disponible: 'Disponible',
    maintenance: 'En maintenance'
  };

  const getStatutBadge = (statut: string) => {
    const styles: any = {
      loué: 'bg-green-100 text-green-800',
      disponible: 'bg-blue-100 text-blue-800',
      maintenance: 'bg-orange-100 text-orange-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[statut]}`}>
        {statutLabels[statut]}
      </span>
    );
  };

  const getTypeIcon = (type: string) => {
    const icons: any = {
      appartement: <Home size={20} />,
      villa: <Building2 size={20} />,
      studio: <Home size={20} />,
      bureau: <Building2 size={20} />,
      commerce: <Building2 size={20} />
    };
    return icons[type] || <Home size={20} />;
  };

  const formatMontant = (montant: number) =>
    new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';

  const filteredBiens = biens.filter(b =>
    (b.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.adresse.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.quartier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.reference.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterType === 'tous' || b.type === filterType) &&
    (filterStatut === 'tous' || b.statut === filterStatut)
  );

  const handleAddBien = () => {
    if (newBien.nom && newBien.adresse && newBien.loyerMensuel) {
      const nouveauBien = {
        id: biens.length + 1,
        reference: `BN-${String(biens.length + 1).padStart(3, '0')}`,
        ...newBien,
        surface: parseFloat(newBien.surface),
        chambres: parseInt(newBien.chambres),
        sallesBain: parseInt(newBien.sallesBain),
        loyerMensuel: parseFloat(newBien.loyerMensuel),
        statut: 'disponible',
        locataire: null,
        dateOccupation: null,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'
      };
      setBiens([...biens, nouveauBien]);
      setShowAddBien(false);
      setNewBien({
        reference: '',
        nom: '',
        type: 'appartement',
        adresse: '',
        quartier: '',
        surface: '',
        chambres: '',
        sallesBain: '',
        loyerMensuel: ''
      });
    }
  };

  const stats = {
    total: biens.length,
    loues: biens.filter(b => b.statut === 'loué').length,
    disponibles: biens.filter(b => b.statut === 'disponible').length,
    revenuTotal: biens.filter(b => b.statut === 'loué').reduce((sum, b) => sum + b.loyerMensuel, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Biens Immobiliers</h1>
          <p className="text-gray-600">Gérez votre portefeuille de propriétés</p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Biens</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Building2 className="text-blue-600" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Loués</p>
              <p className="text-3xl font-bold text-green-600">{stats.loues}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <User className="text-green-600" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Disponibles</p>
              <p className="text-3xl font-bold text-blue-600">{stats.disponibles}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Home className="text-blue-600" size={24} />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Revenu Mensuel</p>
              <p className="text-2xl font-bold text-green-600">{formatMontant(stats.revenuTotal)}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        {/* Barre d'actions */}
        <div className="bg-white rounded-lg shadow p-4 mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex-1 w-full md:w-auto relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="tous">Tous types</option>
              <option value="appartement">Appartement</option>
              <option value="villa">chambre</option>
              <option value="studio">Studio</option>
              
            </select>

            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              value={filterStatut}
              onChange={(e) => setFilterStatut(e.target.value)}
            >
              <option value="tous">Tous statuts</option>
              <option value="loué">Loué</option>
              <option value="disponible">Disponible</option>
              <option value="maintenance">En maintenance</option>
            </select>

         <Link
  href={`/Local/Formulaire`} 
  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
>
  <Plus size={20} /> Ajout/Modifier
</Link>
          </div>
        </div>

        {/* Grille des biens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBiens.map(bien => (
            <div key={bien.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
              <div className="relative h-48">
                <img src={bien.image} alt={bien.nom} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3">{getStatutBadge(bien.statut)}</div>
                <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded text-xs font-semibold">{bien.reference}</div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{bien.nom}</h3>
                  {getTypeIcon(bien.type)}
                </div>
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <MapPin size={16} className="mr-1" /> {bien.quartier}
                </div>
                <div className="text-sm text-gray-600 mb-3">{bien.adresse}</div>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                  <span>{bien.surface} m²</span>
                  {bien.chambres > 0 && <span>{bien.chambres} ch.</span>}
                  <span>{bien.sallesBain} sdb</span>
                </div>
                <div className="border-t pt-3 mb-3 flex items-center justify-between">
                  <span className="text-sm text-gray-600">Loyer mensuel</span>
                  <span className="text-lg font-bold text-blue-600">{formatMontant(bien.loyerMensuel)}</span>
                </div>
                {bien.locataire && <div className="bg-gray-50 rounded p-2 mb-3 text-sm"><span className="text-gray-600">Locataire: </span><span className="font-semibold">{bien.locataire}</span></div>}
                <div className="flex gap-2">
                 <div className="flex gap-2">
  <Link
    href={`/Local/Detail`}
    className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center justify-center gap-2"
  >
    <Eye size={16} /> Détails
  </Link>

  <Link
    href={`/Local/Historique`}
    className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 flex items-center justify-center gap-2"
  >
    Historique
  </Link>

  <Link
    href={`/Local/Document`}
    className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 flex items-center justify-center gap-2"
  >
    Documents
  </Link>

  <Link
    href={`/Local/Inspection`}
    className="flex-1 px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 flex items-center justify-center gap-2"
  >
    Inspection
  </Link>
</div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
