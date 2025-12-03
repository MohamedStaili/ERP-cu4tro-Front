// src/layouts/RootLayout.jsx
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const RootLayout = () => {
    const location = useLocation();
    const isOnLogin = location.pathname === "/login";

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-100 dark:from-gray-950 dark:via-gray-900 dark:to-slate-950 text-gray-900 dark:text-gray-100">
            {/* Barre supérieure */}
            <header className="border-b border-gray-200/70 dark:border-gray-800/70 bg-white/70 dark:bg-gray-950/70 backdrop-blur-md">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
                    {/* Logo + titre */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold shadow-sm">
                            M
                        </div>
                        <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-wide">
                Mini ERP
              </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                Gestion simplifiée
              </span>
                        </div>
                    </div>

                    {/* Boutons à droite */}
                    <div className="flex items-center gap-3">
                        {!isOnLogin && (
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center rounded-full
                           bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white
                           shadow-sm hover:bg-indigo-700 active:bg-indigo-800
                           transition-colors duration-150"
                            >
                                Se connecter
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            {/* Contenu principal */}
            <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col px-4 py-8 md:py-12">
                {/* Si tu veux une page d'accueil par défaut */}
                {location.pathname === "/" && (
                    <section className="grid gap-10 md:grid-cols-2 md:items-center">
                        {/* Bloc texte */}
                        <div className="space-y-5">
                            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                                Pilotez votre mini ERP en toute simplicité
                            </h1>
                            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
                                Administrez vos utilisateurs, clients, produits, leads,
                                commandes et réclamations depuis une interface unique.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to="/login"
                                    className="inline-flex items-center justify-center rounded-full
                             bg-indigo-600 px-5 py-2 text-sm font-semibold text-white
                             shadow-md hover:bg-indigo-700 active:bg-indigo-800
                             transition-all duration-150"
                                >
                                    Accéder à l&apos;espace admin
                                </Link>
                                <button
                                    type="button"
                                    className="inline-flex items-center justify-center rounded-full
                             border border-gray-300 dark:border-gray-700
                             bg-white/70 dark:bg-gray-900/70
                             px-4 py-2 text-sm font-medium
                             text-gray-800 dark:text-gray-100
                             hover:bg-gray-50 dark:hover:bg-gray-800
                             transition-colors duration-150"
                                >
                                    Découvrir les fonctionnalités
                                </button>
                            </div>
                        </div>

                        {/* Bloc visuel (placeholder) */}
                        <div className="relative mt-6 md:mt-0">
                            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-200/60 via-transparent to-sky-200/60 dark:from-indigo-900/40 dark:via-transparent dark:to-sky-900/40 blur-2xl" />
                            <div className="relative rounded-3xl border border-gray-200/70 dark:border-gray-800/70 bg-white/80 dark:bg-gray-950/80 shadow-xl p-5 space-y-4">
                                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Aperçu
                  </span>
                                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200">
                    En ligne
                  </span>
                                </div>
                                <div className="grid gap-3 text-xs">
                                    <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Clients
                    </span>
                                        <span className="font-semibold">+245</span>
                                    </div>
                                    <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Leads actifs
                    </span>
                                        <span className="font-semibold">38</span>
                                    </div>
                                    <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Commandes en cours
                    </span>
                                        <span className="font-semibold">17</span>
                                    </div>
                                    <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Réclamations ouvertes
                    </span>
                                        <span className="font-semibold">5</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Contenu des routes enfants (ex: /login) */}
                {location.pathname !== "/" && <Outlet />}
            </main>
        </div>
    );
};

export default RootLayout;
