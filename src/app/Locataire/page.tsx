"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Search,
  X,
  CheckCircle,
  AlertCircle,
  Clock,
  Eye,
} from "lucide-react";

type Locataire = {
  nom: string;
  quartier: string;
  apartment: string;
  phone: string;
  loyerMensuel: number;
  statutPaiement: "payé" | "en retard" | "en attente";
  statutContrat: "actif" | "expiré";
};

export default function LocatairesPage() {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [locataires, setLocataires] = useState<Locataire[]>([
    {
      nom: "Jovanie Demanou",
      quartier: "Bastos",
      apartment: "A12",
      phone: "690000000",
      loyerMensuel: 150000,
      statutPaiement: "payé",
      statutContrat: "actif",
    },
    {
      nom: "Amina Colins",
      quartier: "Logpom",
      apartment: "B03",
      phone: "699123456",
      loyerMensuel: 120000,
      statutPaiement: "en retard",
      statutContrat: "expiré",
    },
  ]);

  const [newLocataire, setNewLocataire] = useState({
    nom: "",
    quartier: "",
    apartment: "",
    phone: "",
    loyerMensuel: "",
  });

  const handleAddLocataire = () => {
    if (!newLocataire.nom.trim() || !newLocataire.phone.trim()) return;

    setLocataires([
      ...locataires,
      {
        nom: newLocataire.nom,
        quartier: newLocataire.quartier,
        apartment: newLocataire.apartment,
        phone: newLocataire.phone,
        loyerMensuel: Number(newLocataire.loyerMensuel),
        statutPaiement: "en attente",
        statutContrat: "actif",
      },
    ]);

    setShowModal(false);

    setNewLocataire({
      nom: "",
      quartier: "",
      apartment: "",
      phone: "",
      loyerMensuel: "",
    });
  };

  const filteredLocataires = locataires.filter((loc) =>
    loc.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatutPaiementBadge = (statut: Locataire["statutPaiement"]) => {
    switch (statut) {
      case "payé":
        return (
          <span className="text-green-600 flex items-center gap-1">
            <CheckCircle size={14} /> Paiement OK
          </span>
        );
      case "en retard":
        return (
          <span className="text-red-600 flex items-center gap-1">
            <AlertCircle size={14} /> Retard
          </span>
        );
      default:
        return (
          <span className="text-orange-600 flex items-center gap-1">
            <Clock size={14} /> En attente
          </span>
        );
    }
  };

  const getStatutContratBadge = (statut: Locataire["statutContrat"]) => {
    return statut === "actif" ? (
      <span className="text-green-700 flex items-center gap-1">🔒 Contrat actif</span>
    ) : (
      <span className="text-gray-700 flex items-center gap-1">📄 Contrat expiré</span>
    );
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

    <h2 className="text-2xl font-bold text-gray-800">Locataires</h2>

    <button
      onClick={() => setShowModal(true)}
      className="px-4 py-2 bg-green-600 text-white rounded-lg shadow-sm hover:bg-green-700 transition"
    >
      + Ajouter
    </button>

  </div>
        

      <div className="bg-white p-4 rounded-lg shadow mb-6 flex items-center gap-3 border">
        <Search size={18} className="text-gray-500" />
        <input
          type="text"
          placeholder="Rechercher un locataire..."
          className="flex-1 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredLocataires.map((loc, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow border">
            <h3 className="text-lg font-bold text-gray-800">{loc.nom}</h3>
            <p className="text-gray-600 flex items-center gap-1">
              <MapPin size={14} /> {loc.quartier}
            </p>
            <p className="mt-1 text-sm text-gray-700">
              Appartement: {loc.apartment}
            </p>
            <p className="text-sm text-gray-700">Téléphone: {loc.phone}</p>
            <p className="mt-2 font-semibold text-gray-800">
              {loc.loyerMensuel.toLocaleString()} FCFA / mois
            </p>

            <div className="mt-3 flex flex-col gap-1">
              {getStatutPaiementBadge(loc.statutPaiement)}
              {getStatutContratBadge(loc.statutContrat)}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/Detail-locataire/Detail"
                className="px-3 py-2 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 flex items-center justify-center gap-2"
              >
                <Eye size={16} /> Détails
              </Link>
              <Link
                href="/Detail-locataire/Historique"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Historique
              </Link>
              <Link
                href="/Detail-locataire/Document"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Documents
              </Link>
              <Link
                href="/Detail-locataire/Modification"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center"
              >
                Modifier
              </Link>
              <Link
                href="/Detail-locataire/Dossier"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center col-span-2"
              >
                Dossier complet
              </Link>
              <Link
                href="/Detail-locataire/Liste"
                className="px-3 py-2 bg-gray-50 text-gray-600 rounded hover:bg-gray-100 text-center col-span-2"
              >
                Liste locataire sortant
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

            <h3 className="text-xl font-bold mb-4">Ajouter un locataire</h3>

            <div className="flex flex-col gap-3">
              {["nom", "quartier", "apartment", "phone", "loyerMensuel"].map(
                (field) => (
                  <input
                    key={field}
                    type={field === "loyerMensuel" ? "number" : "text"}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    className="border p-2 rounded"
                    value={(newLocataire as any)[field]}
                    onChange={(e) =>
                      setNewLocataire({
                        ...newLocataire,
                        [field]: e.target.value,
                      })
                    }
                  />
                )
              )}

              <button
                onClick={handleAddLocataire}
                className="bg-green-600 text-white py-2 rounded hover:bg-green-700"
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
