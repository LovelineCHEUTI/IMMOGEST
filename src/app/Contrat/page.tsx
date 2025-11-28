"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, X, Eye, CheckCircle, AlertCircle, Clock } from "lucide-react";

type Contrat = {
  locataire: string;
  apartment: string;
  dateDebut: string;
  dateFin: string;
  montant: number;
  statut: "actif" | "expiré" | "brouillon";
};

export default function ContratsPage() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [contrats, setContrats] = useState<Contrat[]>([
    {
      locataire: "Jovanie Demanou",
      apartment: "A12",
      dateDebut: "2025-01-01",
      dateFin: "2026-01-01",
      montant: 150000,
      statut: "actif",
    },
    {
      locataire: "Amina Colins",
      apartment: "B03",
      dateDebut: "2024-01-01",
      dateFin: "2025-01-01",
      montant: 120000,
      statut: "expiré",
    },
  ]);

  const [newContrat, setNewContrat] = useState({
    locataire: "",
    apartment: "",
    dateDebut: "",
    dateFin: "",
    montant: "",
  });

  const handleAddContrat = () => {
    if (!newContrat.locataire.trim() || !newContrat.apartment.trim()) return;

    setContrats([
      ...contrats,
      {
        locataire: newContrat.locataire,
        apartment: newContrat.apartment,
        dateDebut: newContrat.dateDebut,
        dateFin: newContrat.dateFin,
        montant: Number(newContrat.montant),
        statut: "brouillon",
      },
    ]);

    setShowModal(false);
    setNewContrat({
      locataire: "",
      apartment: "",
      dateDebut: "",
      dateFin: "",
      montant: "",
    });
  };

  const filteredContrats = contrats.filter((c) =>
    c.locataire.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatutBadge = (statut: Contrat["statut"]) => {
    switch (statut) {
      case "actif":
        return (
          <span className="text-green-600 flex items-center gap-1">
            <CheckCircle size={14} /> Actif
          </span>
        );
      case "expiré":
        return (
          <span className="text-red-600 flex items-center gap-1">
            <AlertCircle size={14} /> Expiré
          </span>
        );
      default:
        return (
          <span className="text-orange-600 flex items-center gap-1">
            <Clock size={14} /> Brouillon
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex justify-between items-center mb-8">
        <Link
          href="/Dashboard/Gestionnaire"
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <span>Retour</span>
        </Link>

        <h2 className="text-2xl font-bold text-gray-800">Contrats</h2>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 transition flex items-center gap-2"
        >
          <Plus size={20} /> Nouveau Contrat
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-6 flex items-center gap-3 border">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Rechercher un contrat..."
          className="flex-1 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredContrats.map((contrat, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-lg font-bold text-gray-800">{contrat.locataire}</h3>
            <p className="text-gray-700">Appartement: {contrat.apartment}</p>
            <p className="text-gray-700">
              Durée: {contrat.dateDebut} - {contrat.dateFin}
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              {contrat.montant.toLocaleString()} FCFA / mois
            </p>

            <div className="mt-3">{getStatutBadge(contrat.statut)}</div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/Detail-contrat/Detail"
                className="px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center justify-center gap-2"
              >
                <Eye size={16} /> Détails
              </Link>
              <Link
                href="/Detail-contrat/Modèle"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Modèle
              </Link>
               <Link
                href="/Detail-contrat/Formulaire-contrat"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Formulaire contrat
              </Link>
               <Link
                href="/Detail-contrat/Formulaire-renouvellement"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Formulaire renouvellement
              </Link>
               <Link
                href="/Detail-contrat/Formulaire-resolution"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Formulaire resolution
              </Link>
               <Link
                href="/Detail-contrat/Liste"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Liste
              </Link>
            </div>
            
            
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 relative">
            <button
              className="absolute top-2 right-2 text-gray-600"
              onClick={() => setShowModal(false)}
            >
              <X size={20} />
            </button>

            <h3 className="text-xl font-bold mb-4">Ajouter un contrat</h3>

            <div className="flex flex-col gap-3">
              {["locataire", "apartment", "dateDebut", "dateFin", "montant"].map(
                (field) => (
                  <input
                    key={field}
                    type={field === "montant" ? "number" : "text"}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    className="border p-2 rounded"
                    value={(newContrat as any)[field]}
                    onChange={(e) =>
                      setNewContrat({
                        ...newContrat,
                        [field]: e.target.value,
                      })
                    }
                  />
                )
              )}

              <button
                onClick={handleAddContrat}
                className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
