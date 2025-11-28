'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, AlertCircle, Edit2, ArrowLeft } from 'lucide-react'; // <-- ArrowLeft ajouté

type Inspection = {
  id: number;
  zone: string;
  etat: string;
  commentaire?: string;
};

type Props = {
  biensId: number;
};

const InspectionBien: React.FC<Props> = ({ biensId }) => {
  const [inspections, setInspections] = useState<Inspection[]>([
    { id: 1, zone: 'Salon', etat: 'Bon', commentaire: 'Peinture propre' },
    { id: 2, zone: 'Cuisine', etat: 'Moyen', commentaire: 'Robinet fuit légèrement' },
    { id: 3, zone: 'Chambre principale', etat: 'Bon', commentaire: '' },
  ]);

  const getEtatBadge = (etat: string) => {
    const styles: any = {
      Bon: 'bg-green-100 text-green-800',
      Moyen: 'bg-yellow-100 text-yellow-800',
      Mauvais: 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[etat]}`}>{etat}</span>;
  };

  const getEtatIcon = (etat: string) => {
    if (etat === 'Bon') return <CheckCircle className="text-green-500" size={20} />;
    if (etat === 'Moyen') return <AlertCircle className="text-yellow-500" size={20} />;
    return <AlertCircle className="text-red-500" size={20} />;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link 
        href="/Locaux"
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
      >
        <ArrowLeft size={20} />
        <span>Retour à la liste des biens</span>
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Rapport d’Inspection du Bien {biensId}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {inspections.map(i => (
            <div key={i.id} className="bg-white rounded-lg shadow p-4 flex items-start gap-4 hover:shadow-lg transition">
              <div>{getEtatIcon(i.etat)}</div>
              <div>
                <h2 className="font-semibold text-gray-800">{i.zone}</h2>
                <div className="flex items-center gap-2 mt-1">
                  {getEtatBadge(i.etat)}
                </div>
                <p className="text-sm text-gray-500 mt-2">{i.commentaire || '-'}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
          onClick={() => alert('Fonction pour ajouter/modifier une inspection')}
        >
          <Edit2 size={16} /> Ajouter / Modifier Inspection
        </button>
      </div>
    </div>
  );
};

export default InspectionBien;
