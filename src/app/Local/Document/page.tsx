'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Image, Eye, ArrowLeft } from 'lucide-react'; // <-- ArrowLeft ajouté

type Document = {
  id: number;
  nom: string;
  type: string;
  url: string;
  date: string;
};

type Props = {
  biensId: number;
};

const DocumentsBien: React.FC<Props> = ({ biensId }) => {
  const [documents, setDocuments] = useState<Document[]>([
    { id: 1, nom: 'Bail', type: 'PDF', url: '#', date: '2024-01-15' },
    { id: 2, nom: 'Facture Loyer Janvier', type: 'PDF', url: '#', date: '2024-01-31' },
    { id: 3, nom: 'Photo Appartement', type: 'Image', url: '#', date: '2024-01-20' },
  ]);

  const getIcon = (type: string) => {
    if (type.toLowerCase() === 'pdf') return <FileText size={20} className="text-red-500" />;
    if (type.toLowerCase() === 'image') return <Image size={20} className="text-green-500" />;
    return <FileText size={20} className="text-gray-500" />;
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

      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Documents du Bien {biensId}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map(doc => (
            <div key={doc.id} className="bg-white rounded-lg shadow p-4 flex items-center justify-between hover:shadow-lg transition">
              <div className="flex items-center gap-4">
                {getIcon(doc.type)}
                <div>
                  <h2 className="font-semibold text-gray-800">{doc.nom}</h2>
                  <p className="text-sm text-gray-500">{doc.date}</p>
                </div>
              </div>
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center gap-1"
              >
                <Eye size={16} /> Voir
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentsBien;
