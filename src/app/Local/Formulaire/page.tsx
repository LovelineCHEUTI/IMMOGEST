'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

// Définition du type Bien
type Bien = {
  id?: number;
  reference?: string;
  nom: string;
  type: string;
  adresse: string;
  quartier: string;
  surface: number | string;
  chambres: number | string;
  sallesBain: number | string;
  loyerMensuel: number | string;
  statut?: string;
  locataire?: string | null;
  dateOccupation?: string | null;
  image?: string;
};

// Composant FormulaireBien
const FormulaireBien: React.FC<{
  bien?: Bien;
  onSave: (bien: Bien) => void;
  onCancel: () => void;
}> = ({ bien, onSave, onCancel }) => {
  const [formBien, setFormBien] = useState<Bien>({
    nom: '',
    type: 'appartement',
    adresse: '',
    quartier: '',
    surface: '',
    chambres: '',
    sallesBain: '',
    loyerMensuel: '',
    ...bien,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormBien(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const preparedBien = {
      ...formBien,
      surface: Number(formBien.surface),
      chambres: Number(formBien.chambres),
      sallesBain: Number(formBien.sallesBain),
      loyerMensuel: Number(formBien.loyerMensuel),
    };
    onSave(preparedBien);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
     <Link 
  href="/Locaux" // Le chemin vers votre page Locaux
  className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
>
  <ArrowLeft size={20} />
  <span>Retour à la liste des biens</span>
</Link>
      <h2 className="text-2xl font-bold mb-6">{bien ? 'Modifier le Bien' : 'Ajouter un Nouveau Bien'}</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom du bien *</label>
          <input
            type="text"
            name="nom"
            value={formBien.nom}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
          <select
            name="type"
            value={formBien.type}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="appartement">Appartement</option>
            <option value="villa">Villa</option>
            <option value="studio">Studio</option>
            <option value="bureau">Bureau</option>
            <option value="commerce">Commerce</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Adresse *</label>
          <input
            type="text"
            name="adresse"
            value={formBien.adresse}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Quartier *</label>
          <input
            type="text"
            name="quartier"
            value={formBien.quartier}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Surface (m²) *</label>
            <input
              type="number"
              name="surface"
              value={formBien.surface}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Chambres</label>
            <input
              type="number"
              name="chambres"
              value={formBien.chambres}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Salles de bain</label>
            <input
              type="number"
              name="sallesBain"
              value={formBien.sallesBain}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Loyer mensuel (FCFA) *</label>
            <input
              type="number"
              name="loyerMensuel"
              value={formBien.loyerMensuel}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 border rounded hover:bg-gray-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {bien ? 'Enregistrer les modifications' : 'Ajouter'}
          </button>
        </div>
      </form>
    </div>
  );
};

// Composant Page de la route /Local/Formulaire
export default function PageFormulaire() {
  const router = useRouter();

  const handleSave = (bien: Bien) => {
    // Ici tu peux faire un fetch vers ton backend ou state global
    console.log('Bien sauvegardé :', bien);
    router.push('/Local'); // Retour à la liste
  };

  const handleCancel = () => {
    router.push('/Local'); // Retour à la liste
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <FormulaireBien onSave={handleSave} onCancel={handleCancel} />
    </div>
  );
}
