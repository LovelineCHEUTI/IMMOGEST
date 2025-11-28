'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  Search,
  Plus,
  FileText,
  Calendar,
  User,
  Home,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Download,
  Filter,
} from 'lucide-react';
import Link from 'next/link';

export default function ListeContrats() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState('tous');
  const [filterType, setFilterType] = useState('tous');

  const contrats = [
    {
      id: 1,
      numero: 'CTR-001',
      locataire: 'Jean Dupont',
      bien: 'Appartement A1',
      quartier: 'Bastos',
      typeContrat: 'location',
      loyerMensuel: 150000,
      dateDebut: '2023-10-01',
      dateFin: '2024-10-01',
      statut: 'actif',
    },
    {
      id: 2,
      numero: 'CTR-002',
      locataire: 'Sarah Nguene',
      bien: 'Studio S4',
      quartier: 'Omnisport',
      typeContrat: 'location',
      loyerMensuel: 75000,
      dateDebut: '2023-12-01',
      dateFin: '2024-06-01',
      statut: 'expire_bientot',
    },
    {
      id: 3,
      numero: 'CTR-003',
      locataire: 'Paul Mbida',
      bien: 'Villa V2',
      quartier: 'Bonapriso',
      typeContrat: 'bail',
      loyerMensuel: 500000,
      dateDebut: '2022-10-01',
      dateFin: '2023-10-01',
      statut: 'expiré',
    },
  ];

  const formatMontant = (montant: number) =>
    new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('fr-FR');

  const mathDiff = (dateStr: string) => {
    const diff = new Date(dateStr).getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  const badge = (statut: string) => {
    const color: any = {
      actif: 'bg-green-100 text-green-800',
      expire_bientot: 'bg-orange-100 text-orange-800',
      expiré: 'bg-red-100 text-red-800',
    };
    const icon: any = {
      actif: <CheckCircle size={14} />,
      expire_bientot: <AlertCircle size={14} />,
      expiré: <AlertCircle size={14} />,
    };
    const label: any = {
      actif: 'Actif',
      expire_bientot: 'Expire bientôt',
      expiré: 'Expiré',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${color[statut]}`}>
        {icon[statut]} {label[statut]}
      </span>
    );
  };

  const filtered = contrats.filter(c => {
    const text =
      c.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.locataire.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.bien.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.quartier.toLowerCase().includes(searchTerm.toLowerCase());
    const st = filterStatut === 'tous' || c.statut === filterStatut;
    const tp = filterType === 'tous' || c.typeContrat === filterType;
    return text && st && tp;
  });

  const stats = {
    total: contrats.length,
    actifs: contrats.filter(c => c.statut === 'actif').length,
    expireBientot: contrats.filter(c => c.statut === 'expire_bientot').length,
    revenus: contrats
      .filter(c => c.statut === 'actif')
      .reduce((sum, c) => sum + c.loyerMensuel, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <Link href="/Contrat" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2">
              <ArrowLeft size={20} />
              Retour
            </Link>
            <h1 className="text-3xl font-bold text-gray-800">Liste des Contrats</h1>
          </div>

          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <Plus size={20} /> Nouveau Contrat
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-500">Contrats actifs</p>
            <h3 className="text-2xl font-bold">{stats.actifs}</h3>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-500">Expire bientôt</p>
            <h3 className="text-2xl font-bold">{stats.expireBientot}</h3>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-500">Revenus Mensuels</p>
            <h3 className="text-2xl font-bold">{formatMontant(stats.revenus)}</h3>
          </div>
        </div>

        {/* Filtres */}
        <div className="flex gap-4 items-center mb-6">
          <div className="flex items-center gap-2 w-full bg-white p-2 rounded-lg shadow">
            <Search size={18} />
            <input
              type="text"
              placeholder="Rechercher contrat..."
              className="w-full outline-none"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="bg-white p-2 rounded-lg shadow"
            onChange={(e) => setFilterStatut(e.target.value)}>
            <option value="tous">Statut : Tous</option>
            <option value="actif">Actif</option>
            <option value="expire_bientot">Expire bientôt</option>
            <option value="expiré">Expiré</option>
          </select>

          <select
            className="bg-white p-2 rounded-lg shadow"
            onChange={(e) => setFilterType(e.target.value)}>
            <option value="tous">Type : Tous</option>
            <option value="location">Location</option>
            <option value="bail">Bail</option>
          </select>
        </div>

        {/* Table des contrats */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-gray-700 text-sm font-semibold">
              <tr>
                <th className="p-3">N° Contrat</th>
                <th className="p-3">Locataire</th>
                <th className="p-3">Bien</th>
                <th className="p-3">Loyer</th>
                <th className="p-3">Fin</th>
                <th className="p-3">Statut</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{c.numero}</td>
                  <td className="p-3 flex items-center gap-2"><User size={16} /> {c.locataire}</td>
                  <td className="p-3 flex items-center gap-2"><Home size={16} /> {c.quartier}</td>
                  <td className="p-3"><DollarSign size={14} className="inline mr-1" /> {formatMontant(c.loyerMensuel)}</td>
                  <td className="p-3 flex items-center gap-1"><Calendar size={14} /> {formatDate(c.dateFin)}</td>
                  <td className="p-3">{badge(c.statut)}</td>
                  <td className="p-3 flex justify-center gap-3">
                    <button className="text-blue-600 hover:text-blue-800"><Eye size={18} /></button>
                    <button className="text-yellow-600 hover:text-yellow-800"><Edit size={18} /></button>
                    <button className="text-gray-600 hover:text-gray-800"><Download size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}
