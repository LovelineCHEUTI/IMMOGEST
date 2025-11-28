'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, AlertCircle, User, DollarSign, FileText, Calendar, Save } from 'lucide-react';

export default function CreationContrat() {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    // Étape 1: Parties
    locataireId: '',
    bienId: '',
    // Étape 2: Type et durée
    typeContrat: 'Location nue',
    dateDebut: '',
    duree: '24',
    dateSignature: '',
    // Étape 3: Conditions financières
    loyerMensuel: '',
    charges: '0',
    caution: '',
    jourPaiement: '1',
    modePaiement: 'Virement bancaire',
    indexation: 'Annuelle - 2%',
    // Étape 4: Clauses
    animaux: false,
    souslocation: false,
    travaux: 'Interdits sans accord écrit',
    entretien: 'Locataire responsable entretien courant',
    assurance: 'Assurance habitation obligatoire',
    resiliation: '3',
    clausesParticulieres: ''
  });

  const locatairesDisponibles = [
    { id: 1, nom: 'François Nguema', telephone: '+237 690 555 444', bien: 'Aucun' },
    { id: 2, nom: 'Sophie Atangana', telephone: '+237 677 888 999', bien: 'Aucun' },
    { id: 3, nom: 'David Owona', telephone: '+237 699 222 333', bien: 'Aucun' }
  ];

  const biensDisponibles = [
    { id: 1, reference: 'BN-003', nom: 'Villa Luxueuse Bonapriso', quartier: 'Bonapriso', loyer: 850000 },
    { id: 2, reference: 'BN-006', nom: 'Magasin Commercial Bali', quartier: 'Bali', loyer: 750000 },
    { id: 3, reference: 'BN-008', nom: 'Studio Moderne Essos', quartier: 'Essos', loyer: 280000 }
  ];

  const steps = [
    { number: 1, title: 'Parties', icon: User },
    { number: 2, title: 'Type & Durée', icon: Calendar },
    { number: 3, title: 'Finances', icon: DollarSign },
    { number: 4, title: 'Clauses', icon: FileText },
    { number: 5, title: 'Révision', icon: CheckCircle }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (name === 'loyerMensuel' && value) {
      setFormData(prev => ({
        ...prev,
        caution: (parseFloat(value) * 2).toString()
      }));
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleBienSelect = (e) => {
    const bienId = e.target.value;
    const bien = biensDisponibles.find(b => b.id === parseInt(bienId));
    setFormData(prev => ({
      ...prev,
      bienId,
      loyerMensuel: bien ? bien.loyer.toString() : '',
      caution: bien ? (bien.loyer * 2).toString() : ''
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.locataireId) newErrors.locataireId = 'Sélectionnez un locataire';
      if (!formData.bienId) newErrors.bienId = 'Sélectionnez un bien';
    }

    if (step === 2) {
      if (!formData.dateDebut) newErrors.dateDebut = 'Date requise';
      if (!formData.dateSignature) newErrors.dateSignature = 'Date requise';
    }

    if (step === 3) {
      if (!formData.loyerMensuel) newErrors.loyerMensuel = 'Requis';
      if (!formData.caution) newErrors.caution = 'Requis';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) setCurrentStep(prev => Math.min(prev + 1, 5));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    alert('Contrat créé avec succès ! ✅ Le locataire recevra une copie par email.');
  };

  const formatMontant = (montant) => {
    if (!montant) return '0 FCFA';
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  };

  const calculateDateFin = () => {
    if (!formData.dateDebut || !formData.duree) return '';
    const debut = new Date(formData.dateDebut);
    debut.setMonth(debut.getMonth() + parseInt(formData.duree));
    return debut.toISOString().split('T')[0];
  };

  const locataire = locatairesDisponibles.find(l => l.id === parseInt(formData.locataireId));
  const bien = biensDisponibles.find(b => b.id === parseInt(formData.bienId));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <Link href='/Contrat' ame="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft size={20} />
            <span>Retour à la liste des contrats</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Créer un Nouveau Contrat</h1>
          <p className="text-gray-600">Remplissez les informations pour générer un bail de location</p>
        </div>

        {/* Barres de progression */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                      isCompleted ? 'bg-green-600 text-white' :
                      isActive ? 'bg-blue-600 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {isCompleted ? <CheckCircle size={24}/> : <Icon size={24}/>}
                    </div>
                    <span className={`text-sm font-semibold ${
                      isActive ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-2 ${
                      isCompleted ? 'bg-green-600' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* CONTENU DES FORMULAIRES */}
        <div className="bg-white rounded-lg shadow p-8">
          
          {/* --- ÉTAPE 4 — Clauses --- */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-6">Clauses du Contrat</h2>

              {/* Animaux */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold">Animaux autorisés</p>
                  <p className="text-sm text-gray-600">Les animaux sont-ils autorisés ?</p>
                </div>
                <input type="checkbox" name="animaux" checked={formData.animaux} onChange={handleChange}/>
              </div>

              {/* Sous-location */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold">Sous-location</p>
                  <p className="text-sm text-gray-600">Autorisation de sous-louer ?</p>
                </div>
                <input type="checkbox" name="souslocation" checked={formData.souslocation} onChange={handleChange}/>
              </div>

              {/* Entretien & Assurance */}
              <textarea
                name="clausesParticulieres"
                placeholder="Clauses particulières éventuelles..."
                value={formData.clausesParticulieres}
                onChange={handleChange}
                className="w-full p-4 border border-gray-300 rounded-lg"
                rows={4}
              ></textarea>
            </div>
          )}

          {/* --- ÉTAPE 5 — RÉCAPITULATIF --- */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold mb-6">Révision du Contrat</h2>

              <div className="bg-blue-50 p-4 rounded-lg">
                ✅ Vérifiez l’ensemble des informations avant la création du contrat.
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-bold text-lg mb-2">PARTIES</h3>
                  <p>Locataire : {locataire?.nom}</p>
                  <p>Bien : {bien?.nom}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <h3 className="font-bold text-lg mb-2">DURÉE</h3>
                  <p>Signature : {formData.dateSignature}</p>
                  <p>Début : {formData.dateDebut}</p>
                  <p>Fin : {calculateDateFin()}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <h3 className="font-bold text-lg mb-2">FINANCES</h3>
                  <p>Loyer : {formatMontant(parseInt(formData.loyerMensuel))}</p>
                  <p>Charges : {formatMontant(parseInt(formData.charges))}</p>
                  <p>Caution : {formatMontant(parseInt(formData.caution))}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <h3 className="font-bold text-lg mb-2">CLAUSES</h3>
                  <p>Animaux : {formData.animaux ? 'Oui' : 'Non'}</p>
                  <p>Sous-location : {formData.souslocation ? 'Oui' : 'Non'}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-10">
            {currentStep > 1 && (
              <button onClick={prevStep} className="px-6 py-3 border rounded-lg hover:bg-gray-100">
                Retour
              </button>
            )}

            {currentStep < 5 ? (
              <button
                onClick={nextStep}
                className="ml-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Continuer
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="ml-auto px-6 py-3 bg-green-600 text-white flex items-center gap-2 rounded-lg hover:bg-green-700"
              >
                <Save size={18} /> Créer le Contrat
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
