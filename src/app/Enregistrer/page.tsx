'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
  AlertCircle,
  Home,
  Users
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    role: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const validateStep1 = () => {
    if (!formData.role) {
      setErrors(['Veuillez sélectionner un type de compte']);
      return false;
    }
    setErrors([]);
    return true;
  };

  const validateStep2 = () => {
    const newErrors = [];
    if (!formData.firstName.trim()) newErrors.push('Le prénom est requis');
    if (!formData.lastName.trim()) newErrors.push('Le nom est requis');
    if (!formData.email.trim()) newErrors.push("L'email est requis");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.push("Format d'email invalide");
    }
    if (!formData.phone.trim()) newErrors.push('Le téléphone est requis');
    if (formData.password.length < 8) {
      newErrors.push('Le mot de passe doit contenir au moins 8 caractères');
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.push('Le mot de passe doit contenir majuscule, minuscule et chiffre');
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.push('Les mots de passe ne correspondent pas');
    }
    if (!formData.acceptTerms) {
      newErrors.push("Vous devez accepter les conditions d'utilisation");
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateStep2()) return;

  setIsLoading(true);
  try {
    // Simulation d'appel API
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Redirection selon le rôle choisi
    if (formData.role === 'bailleur') {
      router.push('/Dashboard/Bayeur');
    } else if (formData.role === 'locataire') {
      router.push('/Dashboard/Locataire');
    } else if (formData.role === 'gestionnaire') {
      router.push('/Dashboard/Gestionnaire');
    } else {
      router.push('/Login?registered=true');
    }

  } catch (err) {
    setErrors(["Une erreur est survenue lors de l'inscription"]);
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Logo et Titre */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <div className="inline-flex items-center justify-center mb-4">
              <div className="h-16 w-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                <Building2 className="h-10 w-10 text-white" />
              </div>
            </div>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Créer un compte</h1>
          <p className="text-gray-600">Rejoignez IMMOGEST et simplifiez votre gestion immobilière</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Indicateur de progression */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6">
            <div className="flex items-center justify-between max-w-md mx-auto">
              <div className="flex items-center space-x-3">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= 1 ? 'bg-white text-purple-600 shadow-lg' : 'bg-purple-400 text-white'
                }`}>
                  {step > 1 ? <CheckCircle className="h-7 w-7" /> : '1'}
                </div>
                <div className="text-white hidden sm:block">
                  <p className="text-sm font-medium opacity-90">Étape 1</p>
                  <p className="font-bold">Type de compte</p>
                </div>
              </div>

              <div className="flex-1 h-1 bg-purple-400 mx-4">
                <div
                  className="h-full bg-white transition-all duration-500"
                  style={{ width: step >= 2 ? '100%' : '0%' }}
                ></div>
              </div>

              <div className="flex items-center space-x-3">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= 2 ? 'bg-white text-purple-600 shadow-lg' : 'bg-purple-400 text-white'
                }`}>
                  2
                </div>
                <div className="text-white hidden sm:block">
                  <p className="text-sm font-medium opacity-90">Étape 2</p>
                  <p className="font-bold">Informations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Messages d'erreur */}
            {errors.length > 0 && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-red-800 mb-1">Erreurs de validation :</p>
                    <ul className="list-disc list-inside space-y-1">
                      {errors.map((error, index) => (
                        <li key={index} className="text-sm text-red-700">{error}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Étape 1 : Choix du rôle */}
            {step === 1 && (
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Je suis...</h2>
                <p className="text-gray-600 mb-8 text-center">Sélectionnez le type de compte qui correspond à votre profil</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Locataire */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: 'locataire' })}
                    className={`group relative p-8 border-2 rounded-2xl transition-all transform hover:scale-105 ${
                      formData.role === 'locataire'
                        ? 'border-purple-600 bg-purple-50 shadow-xl ring-4 ring-purple-200'
                        : 'border-gray-200 hover:border-purple-300 hover:shadow-lg'
                    }`}
                  >
                    <div className={`h-20 w-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${
                      formData.role === 'locataire'
                        ? 'bg-purple-600 scale-110'
                        : 'bg-gray-100 group-hover:bg-purple-100'
                    }`}>
                      <User className={`h-10 w-10 ${
                        formData.role === 'locataire' ? 'text-white' : 'text-gray-600 group-hover:text-purple-600'
                      }`} />
                    </div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">👤 Locataire</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Je cherche à louer un logement et payer mon loyer facilement
                    </p>
                    {formData.role === 'locataire' && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle className="h-6 w-6 text-purple-600" />
                      </div>
                    )}
                  </button>

                  {/* Bailleur */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: 'bailleur' })}
                    className={`group relative p-8 border-2 rounded-2xl transition-all transform hover:scale-105 ${
                      formData.role === 'bailleur'
                        ? 'border-green-600 bg-green-50 shadow-xl ring-4 ring-green-200'
                        : 'border-gray-200 hover:border-green-300 hover:shadow-lg'
                    }`}
                  >
                    <div className={`h-20 w-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${
                      formData.role === 'bailleur'
                        ? 'bg-green-600 scale-110'
                        : 'bg-gray-100 group-hover:bg-green-100'
                    }`}>
                      <Home className={`h-10 w-10 ${
                        formData.role === 'bailleur' ? 'text-white' : 'text-gray-600 group-hover:text-green-600'
                      }`} />
                    </div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">🏢 Bailleur</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Je possède un ou plusieurs biens à louer et veux gérer mes locations facilement
                    </p>
                    {formData.role === 'bailleur' && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                    )}
                  </button>

                  {/* Gestionnaire */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, role: 'gestionnaire' })}
                    className={`group relative p-8 border-2 rounded-2xl transition-all transform hover:scale-105 ${
                      formData.role === 'gestionnaire'
                        ? 'border-blue-600 bg-blue-50 shadow-xl ring-4 ring-blue-200'
                        : 'border-gray-200 hover:border-blue-300 hover:shadow-lg'
                    }`}
                  >
                    <div className={`h-20 w-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all ${
                      formData.role === 'gestionnaire'
                        ? 'bg-blue-600 scale-110'
                        : 'bg-gray-100 group-hover:bg-blue-100'
                    }`}>
                      <Users className={`h-10 w-10 ${
                        formData.role === 'gestionnaire' ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'
                      }`} />
                    </div>
                    <h3 className="font-bold text-xl text-gray-900 mb-2">🛠 Gestionnaire</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Je gère des biens pour des propriétaires et veux simplifier la gestion
                    </p>
                    {formData.role === 'gestionnaire' && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle className="h-6 w-6 text-blue-600" />
                      </div>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!formData.role}
                  className="w-full mt-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuer →
                </button>
              </div>
            )}

            {/* Étape 2 : Formulaire complet */}
            {step === 2 && (
              <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Vos informations</h2>
                  <p className="text-gray-600">Complétez votre profil pour finaliser l'inscription</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Veillez saisir votre prénom"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Veillez saisir votre nom"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Adresse Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Veillez saisi votre email"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Numéro de Téléphone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                      placeholder="Entrez votre numéro"
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Pour les paiements Mobile Money/Orange Money</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mot de passe <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full pl-12 pr-12 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        placeholder="Entrez votre mot de passe"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Min. 8 caractères, majuscule, minuscule, chiffre</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Confirmer le mot de passe <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        className="w-full pl-12 pr-12 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.acceptTerms}
                      onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                      className="h-5 w-5 mt-0.5 text-purple-600 rounded border-gray-300 focus:ring-purple-500"
                      required
                    />
                    <span className="text-sm text-gray-700">
                      J'accepte les{' '}
                      <Link href="/terms" className="text-purple-600 hover:text-purple-800 font-semibold underline">
                        conditions d'utilisation
                      </Link>{' '}
                      et la{' '}
                      <Link href="/privacy" className="text-purple-600 hover:text-purple-800 font-semibold underline">
                        politique de confidentialité
                      </Link>{' '}
                      d'IMMOGEST
                    </span>
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setErrors([]);
                    }}
                    className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition-all"
                  >
                    ← Retour
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin h-6 w-6 mr-2" />
                        Création du compte...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2" />
                        Créer mon compte
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              Vous avez déjà un compte?{' '}
              <Link href="/Login" className="text-purple-600 hover:text-purple-800 font-bold">
                Se connecter
              </Link>
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-gray-500">🔒 Vos données sont sécurisées et protégées</p>
        </div>
      </div>
    </div>
  );
}
