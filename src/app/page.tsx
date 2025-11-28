'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Building2,
  Menu,
  X,
  ArrowRight,
  Phone,
  Star,
  Zap,
  CreditCard,
  BarChart3,
  Bell,
  Shield
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const contacts = ['6456611470', '650553063'];

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black/90 backdrop-blur-md shadow-xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center shadow-lg">
                <Building2 className="h-7 w-7 text-black" />
              </div>
              <div>
                <div className="text-lg font-extrabold tracking-tight">IMMOGEST</div>
                <div className="text-xs text-blue-300 font-medium">Vos biens, notre priorité</div>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-200 hover:text-blue-300 transition">Fonctionnalités</a>
              <a href="#how-it-works" className="text-gray-200 hover:text-blue-300 transition">Comment ça marche</a>
              <a href="#testimonials" className="text-gray-200 hover:text-blue-300 transition">Témoignages</a>
              <a href="#pricing" className="text-gray-200 hover:text-blue-300 transition">Tarifs</a>

              <div className="relative">
                <button
                  onClick={() => setIsContactOpen((s) => !s)}
                  className="flex items-center gap-2 px-4 py-2 bg-transparent border border-blue-400 rounded-lg text-blue-300 hover:bg-blue-400/10 transition"
                  aria-expanded={isContactOpen}
                >
                  <Phone className="h-4 w-4" />
                  Contact
                </button>

                {isContactOpen && (
                  <div
                    className="absolute right-0 mt-3 bg-black/95 border border-blue-400 rounded-lg px-4 py-3 shadow-xl z-40 w-[360px]"
                    role="menu"
                  >
                    <div className="flex items-center justify-center gap-6 text-blue-200">
                      {contacts.map((c) => (
                        <a
                          key={c}
                          href={`tel:${c}`}
                          className="px-3 py-2 rounded-md border border-transparent hover:bg-blue-400/10 transition inline-block"
                          aria-label={`Appeler ${c}`}
                        >
                          {c}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* CTA / Mobile button */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3">
                <Link
                  href="/Login"
                  className="px-4 py-2 border border-gray-700 rounded-md hover:border-blue-300 transition"
                >
                  Se connecter
                </Link>
                <Link
                  href="/Enregistrer"
                  className="px-5 py-2 rounded-md bg-gradient-to-r from-purple-700 to-blue-400 text-black font-semibold shadow-lg hover:scale-[1.02] transition-transform inline-flex items-center gap-2"
                >
                  Commencer
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <button
                className="md:hidden p-2 text-gray-200"
                onClick={() => setIsMenuOpen((s) => !s)}
                aria-label="Ouvrir le menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-6 border-t border-gray-800">
              <div className="flex flex-col gap-3 px-2 pt-4">
                <a href="#features" className="px-3 py-2 rounded-md hover:bg-white/5">Fonctionnalités</a>
                <a href="#how-it-works" className="px-3 py-2 rounded-md hover:bg-white/5">Comment ça marche</a>
                <a href="#testimonials" className="px-3 py-2 rounded-md hover:bg-white/5">Témoignages</a>
                <a href="#pricing" className="px-3 py-2 rounded-md hover:bg-white/5">Tarifs</a>

                <div className="px-3 py-2">
                  <div className="font-medium text-blue-300 mb-2">Contact</div>
                  <div className="flex gap-3">
                    {contacts.map((c) => (
                      <a
                        key={c}
                        href={`tel:${c}`}
                        className="px-3 py-2 bg-white/5 rounded-md inline-block"
                      >
                        {c}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 px-3 pt-2">
                  <Link href="/Login" className="flex-1 text-center px-3 py-2 rounded-md bg-gradient-to-r from-purple-700 to-blue-400 text-black font-semibold">Se connecter</Link>
                  <Link href="/Enregistrer" className="flex-1 text-center px-3 py-2 rounded-md bg-gradient-to-r from-purple-700 to-blue-400 text-black font-semibold">Commencer</Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <main className="mt-20 w-full">
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80')"
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/60 border border-blue-400 text-blue-300 mb-6">
                <Zap className="w-4 h-4" />
                Solution premium pour la gestion immobilière
              </div>

              <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
                IMMOGEST — <span className="text-blue-300">Vos biens, notre priorité</span>
              </h1>

              <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
                Paiements automatiques, répartition sécurisée, tableaux de bord détaillés — tout ce dont
                vous avez besoin pour gérer vos biens comme un pro.
              </p>

              <div className="flex justify-center gap-4 flex-wrap">
                <Link
                  href="/Enregistrer"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-700 to-blue-400 text-black rounded-full font-semibold shadow-2xl hover:scale-[1.02] transition"
                >
                  Commencer 
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 rounded-full text-white/90 hover:bg-white/5 transition"
                >
                  Comment ça marche
                </a>
              </div>

              <div className="mt-10 flex items-center justify-center gap-6">
                <div className="flex -space-x-3">
                  <div className="h-10 w-10 rounded-full bg-blue-400 flex items-center justify-center text-black font-bold">M</div>
                  <div className="h-10 w-10 rounded-full bg-purple-700 flex items-center justify-center text-white font-bold">I</div>
                  <div className="h-10 w-10 rounded-full bg-gray-800 border border-white/10 flex items-center justify-center text-white font-bold">G</div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2 text-blue-300">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4" />)}
                  </div>
                  <div className="text-sm text-gray-200">1000+ utilisateurs satisfaits</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </section>

        {/* Stats */}
        <section className="bg-black py-12 border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-extrabold text-blue-300">500+</div>
              <div className="text-sm text-gray-300">Locaux gérés</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-300">1000+</div>
              <div className="text-sm text-gray-300">Utilisateurs actifs</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-300">50M+</div>
              <div className="text-sm text-gray-300">FCFA traités/mois</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-blue-300">99.9%</div>
              <div className="text-sm text-gray-300">Disponibilité</div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">Tout ce dont vous avez besoin</h2>
              <p className="text-gray-300 max-w-2xl mx-auto mt-3">Plateforme complète pour la gestion de vos propriétés, paiements et locataires.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-black/60 p-8 rounded-2xl border border-blue-400/10 hover:scale-[1.02] transition shadow-lg">
                <CreditCard className="w-10 h-10 text-blue-300 mb-4" />
                <h3 className="font-semibold text-white text-xl mb-2">Paiements Mobiles</h3>
                <p className="text-gray-300">Mobile Money & Orange Money intégrés pour paiements rapides et sécurisés.</p>
              </div>

              <div className="bg-black/60 p-8 rounded-2xl border border-blue-400/10 hover:scale-[1.02] transition shadow-lg">
                <BarChart3 className="w-10 h-10 text-blue-300 mb-4" />
                <h3 className="font-semibold text-white text-xl mb-2">Suivi en Temps Réel</h3>
                <p className="text-gray-300">Tableaux de bord intuitifs avec statistiques et graphiques en direct.</p>
              </div>

              <div className="bg-black/60 p-8 rounded-2xl border border-blue-400/10 hover:scale-[1.02] transition shadow-lg">
                <Shield className="w-10 h-10 text-blue-300 mb-4" />
                <h3 className="font-semibold text-white text-xl mb-2">Sécurité Maximale</h3>
                <p className="text-gray-300">Données chiffrées et conformité RGPD assurées.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-20 bg-black">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">Comment ça marche</h2>
              <p className="text-gray-400 max-w-2xl mx-auto mt-3">Simple, rapide et sécurisé</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-gray-900/40 rounded-2xl">
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center text-black font-bold">1</div>
                <h3 className="text-white font-semibold mb-2">Créez votre compte</h3>
                <p className="text-gray-300">Inscription rapide. Choisissez votre profil : locataire, bailleur ou gestionnaire.</p>
              </div>

              <div className="text-center p-6 bg-gray-900/40 rounded-2xl">
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center text-black font-bold">2</div>
                <h3 className="text-white font-semibold mb-2">Configurez vos propriétés</h3>
                <p className="text-gray-300">Ajoutez vos locaux, modes de paiement et invitez vos locataires.</p>
              </div>

              <div className="text-center p-6 bg-gray-900/40 rounded-2xl">
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center text-black font-bold">3</div>
                <h3 className="text-white font-semibold mb-2">Gérez sereinement</h3>
                <p className="text-gray-300">Suivez paiements, notifications et profitez de la répartition automatique.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-900 to-black">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">Ils nous font confiance</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Marie Kamga', role: 'Bailleur', text: "IMMOGEST a simplifié la gestion de mes immeubles." },
                { name: 'Jean Dupont', role: 'Locataire', text: "Payer mon loyer en 2 clics, très pratique." },
                { name: 'Paul Nkolo', role: 'Gestionnaire', text: "Tableau de bord complet, je gagne du temps." }
              ].map((t, i) => (
                <div key={i} className="bg-black/60 rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-full bg-blue-300 flex items-center justify-center font-bold text-black">{t.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                    <div>
                      <div className="font-semibold text-white">{t.name}</div>
                      <div className="text-sm text-gray-400">{t.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-300">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Prêt à simplifier la gestion ?</h2>
            <p className="text-gray-300 mb-8">Rejoignez IMMOGEST aujourd'hui — aucune carte requise pour commencer.</p>
            <div className="flex justify-center gap-4">
              <Link href="/Enregistrer" className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-700 to-blue-400 text-black font-semibold inline-flex items-center gap-2">
                Commencer
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/Login" className="px-6 py-3 rounded-full border border-white/10 text-white">Se connecter</Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-purple-700 to-blue-400 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-black" />
              </div>
              <div>
                <div className="font-bold text-white">IMMOGEST</div>
                <div className="text-sm text-blue-300">Vos biens, notre priorité</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Solution premium de gestion immobilière en Afrique.</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Raccourcis</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#features" className="hover:text-white">Fonctionnalités</a></li>
              <li><a href="#how-it-works" className="hover:text-white">Comment ça marche</a></li>
              <li><a href="#testimonials" className="hover:text-white">Témoignages</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Contact</h4>
            <div className="flex gap-4 items-center text-blue-300 font-medium">
              {contacts.map((c) => (
                <a key={c} href={`tel:${c}`} className="px-3 py-2 bg-white/5 rounded-md inline-block">
                  {c}
                </a>
              ))}
            </div>
            <p className="text-gray-500 text-sm mt-4">© {new Date().getFullYear()} IMMOGEST. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
