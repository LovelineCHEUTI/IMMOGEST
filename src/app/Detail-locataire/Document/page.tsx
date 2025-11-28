"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileText,
  Upload,
  Download,
  Eye,
  Trash2,
  Search,
  CheckCircle,
  AlertCircle,
  Clock,
  File,
  Image,
  Folder
} from "lucide-react";

export default function DocumentsLocataire() {
  const [filterCategorie, setFilterCategorie] = useState("tous");
  const [searchTerm, setSearchTerm] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);

  const locataire = {
    nom: "Jovanie Demanou",
    photo: "https://ui-avatars.com/api/?name=Jovanie-Demanou&background=4F46E5&color=fff&size=100",
    telephone: "+237 690 123 456",
    bien: "Appartement A1 - Entrée général mambou, Bastos"
  };

  const [documents, setDocuments] = useState([
    {
      id: 10,
      nom: "Reçu caution",
      categorie: "Financier",
      type: "PDF",
      taille: "234 KB",
      dateAjout: "2024-01-15",
      dateExpiration: null,
      statut: "valide",
      obligatoire: true,
      description: "Caution de 900 000 FCFA"
    },
    {
      id: 11,
      nom: "Reçu premier loyer",
      categorie: "Financier",
      type: "PDF",
      taille: "189 KB",
      dateAjout: "2024-01-15",
      dateExpiration: null,
      statut: "valide",
      obligatoire: true,
      description: "Premier loyer de 450 000 FCFA"
    },
    {
      id: 12,
      nom: "Attestation assurance habitation",
      categorie: "Assurance",
      type: "PDF",
      taille: "567 KB",
      dateAjout: "2024-01-12",
      dateExpiration: "2025-01-12",
      statut: "expire_bientot",
      obligatoire: true,
      description: "Assurance AXA - À renouveler"
    },
    {
      id: 13,
      nom: "RIB",
      categorie: "Bancaire",
      type: "PDF",
      taille: "145 KB",
      dateAjout: "2024-01-10",
      dateExpiration: null,
      statut: "valide",
      obligatoire: false,
      description: "Relevé d'Identité Bancaire"
    }
  ]);

  const [newDocument, setNewDocument] = useState({
    nom: "",
    categorie: "Identité",
    description: "",
    dateExpiration: ""
  });

  const categories = [
    "Identité",
    "Professionnel",
    "Contrat",
    "État des lieux",
    "Financier",
    "Assurance",
    "Bancaire",
    "Autres"
  ];

  const getStatutBadge = (statut: string) => {
    const styles: any = {
      valide: "bg-green-100 text-green-800",
      actif: "bg-blue-100 text-blue-800",
      expire_bientot: "bg-orange-100 text-orange-800",
      expire: "bg-red-100 text-red-800",
      manquant: "bg-gray-100 text-gray-800"
    };
    const icons: any = {
      valide: <CheckCircle size={14} />,
      actif: <CheckCircle size={14} />,
      expire_bientot: <AlertCircle size={14} />,
      expire: <AlertCircle size={14} />,
      manquant: <Clock size={14} />
    };
    const labels: any = {
      valide: "Valide",
      actif: "Actif",
      expire_bientot: "Expire bientôt",
      expire: "Expiré",
      manquant: "Manquant"
    };

    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 ${styles[statut]}`}>
        {icons[statut]}
        {labels[statut]}
      </span>
    );
  };

  const getFileIcon = (type: string) => {
    const icons: any = {
      PDF: <FileText className="text-red-600" size={24} />,
      ZIP: <Folder className="text-yellow-600" size={24} />,
      JPG: <Image className="text-blue-600" size={24} />,
      PNG: <Image className="text-blue-600" size={24} />,
      DOCX: <File className="text-blue-600" size={24} />
    };
    return icons[type] || <File className="text-gray-600" size={24} />;
  };

  const filteredDocuments = documents.filter((doc) =>
    (filterCategorie === "tous" || doc.categorie === filterCategorie) &&
    (doc.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
     doc.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    total: documents.length,
    obligatoires: documents.filter((d) => d.obligatoire).length,
    valides: documents.filter((d) => d.statut === "valide" || d.statut === "actif").length,
    aExpirer: documents.filter((d) => d.statut === "expire_bientot").length
  };

  const handleUpload = () => {
    if (!newDocument.nom.trim()) return;

    const newDoc = {
      id: documents.length + 1,
      nom: newDocument.nom,
      categorie: newDocument.categorie,
      type: "PDF",
      taille: "1 MB",
      dateAjout: new Date().toISOString().split("T")[0],
      dateExpiration: newDocument.dateExpiration || null,
      statut: "valide",
      obligatoire: false,
      description: newDocument.description
    };

    setDocuments([...documents, newDoc]);
    setShowUploadModal(false);
    setNewDocument({ nom: "", categorie: "Identité", description: "", dateExpiration: "" });
  };

  const handleDelete = (id: number) => {
    if (confirm("Voulez-vous vraiment supprimer ce document ?")) {
      setDocuments(documents.filter((d) => d.id !== id));
    }
  };

  const groupedDocuments = categories.reduce((acc: any, cat: string) => {
    acc[cat] = filteredDocuments.filter((d) => d.categorie === cat);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <Link href="/Locataire" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft size={20} />
          <span>Retour à la fiche locataire</span>
        </Link>

        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <img src={locataire.photo} alt={locataire.nom} className="w-16 h-16 rounded-full" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Documents du Locataire</h1>
              <p className="text-gray-600">{locataire.nom}</p>
              <p className="text-sm text-gray-500">{locataire.bien}</p>
            </div>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Upload size={18} />
            Ajouter un document
          </button>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total", value: stats.total },
            { label: "Obligatoires", value: stats.obligatoires },
            { label: "Valides", value: stats.valides },
            { label: "À expirer", value: stats.aExpirer }
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-lg p-4 text-center shadow">
              <p className="text-lg font-bold text-gray-900">{s.value}</p>
              <p className="text-sm text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filtres */}
        <div className="flex gap-4 items-center mb-6">
          <input
            type="text"
            placeholder="Rechercher..."
            className="px-4 py-2 border rounded-lg bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="px-4 py-2 border rounded-lg bg-white"
            value={filterCategorie}
            onChange={(e) => setFilterCategorie(e.target.value)}
          >
            <option value="tous">Toutes catégories</option>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Liste de documents */}
        {categories.map((cat) => (
          groupedDocuments[cat]?.length > 0 && (
            <div key={cat} className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">{cat}</h3>
              <div className="grid grid-cols-2 gap-4">
                {groupedDocuments[cat].map((doc: any) => (
                  <div key={doc.id} className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
                    {getFileIcon(doc.type)}
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doc.nom}</p>
                      <p className="text-sm text-gray-600">{doc.description}</p>
                      <div className="mt-2">{getStatutBadge(doc.statut)}</div>
                    </div>

                    <div className="flex gap-2">
                      <button className="text-gray-600 hover:text-blue-600">
                        <Eye size={18} />
                      </button>
                      <button className="text-gray-600 hover:text-green-600">
                        <Download size={18} />
                      </button>
                      <button
                        className="text-gray-600 hover:text-red-600"
                        onClick={() => handleDelete(doc.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}

        {/* Modale Upload */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
              <h2 className="text-lg font-bold mb-4">Ajouter un document</h2>

              <input
                type="text"
                placeholder="Nom du document"
                className="w-full border rounded px-3 py-2 mb-3"
                value={newDocument.nom}
                onChange={(e) => setNewDocument({ ...newDocument, nom: e.target.value })}
              />

              <select
                className="w-full border rounded px-3 py-2 mb-3"
                value={newDocument.categorie}
                onChange={(e) => setNewDocument({ ...newDocument, categorie: e.target.value })}
              >
                {categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>

              <textarea
                placeholder="Description"
                className="w-full border rounded px-3 py-2 mb-3"
                value={newDocument.description}
                onChange={(e) => setNewDocument({ ...newDocument, description: e.target.value })}
              />

              <input
                type="date"
                className="w-full border rounded px-3 py-2 mb-4"
                value={newDocument.dateExpiration}
                onChange={(e) => setNewDocument({ ...newDocument, dateExpiration: e.target.value })}
              />

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Annuler
                </button>

                <button
                  onClick={handleUpload}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
