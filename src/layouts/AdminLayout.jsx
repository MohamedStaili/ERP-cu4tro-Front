// src/layouts/AdminLayout.jsx
import React, { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Users,
    Package,
    ShoppingCart,
    FileText,
    ClipboardList,
    LogOut,
} from "lucide-react";

import useAuthStore from "../stores/authStore";
import {useLogout, useMe} from "../api/auth/auth.queries.js";

const menuItems = [
    { label: "Dashboard", to: "/admin", icon: LayoutDashboard },
    { label: "Users", to: "/admin/users", icon: Users },
    { label: "Clients", to: "/admin/clients", icon: Users },
    { label: "Products", to: "/admin/products", icon: Package },
    { label: "Client Products", to: "/admin/client-products", icon: ShoppingCart },
    { label: "Leads", to: "/admin/leads", icon: FileText },
    { label: "Claims", to: "/admin/claims", icon: ClipboardList },
];

const AdminLayout = () => {
    const navigate = useNavigate();
    const { user, roles, isLogged } = useAuthStore();

    const { isLoading, isError } = useMe();

    const logoutMutation = useLogout();

    useEffect(() => {
        // si erreur sur /me ou pas connecté → rediriger vers /login
        if (!isLoading && (isError || !isLogged)) {
            navigate("/auth/login", { replace: true });
        }
    }, [isLoading, isError, isLogged, navigate]);

    const handleLogout = async () => {
        try {
            await logoutMutation.mutateAsync();
            navigate("/auth/login", { replace: true });
        } catch {
            // tu peux ajouter une notif si besoin
        }
    };

    // état de chargement global (tu peux customiser)
    if (isLoading && !user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-200">
                <div className="animate-pulse text-sm">Chargement de votre session...</div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
            {/* Sidebar */}
            <aside
                className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col
                   border-r border-gray-200 dark:border-gray-800
                   bg-white/90 dark:bg-gray-950/90 backdrop-blur-md"
            >
                {/* Logo / Titre */}
                <div className="flex h-16 items-center gap-2 px-5 border-b border-gray-200 dark:border-gray-800">
                    <div className="h-8 w-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
                        M
                    </div>
                    <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide">
              Mini ERP
            </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
              Admin Panel
            </span>
                    </div>
                </div>

                {/* Menu */}
                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-3">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        end={item.to === "/admin"}
                                        className={({ isActive }) =>
                                            [
                                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                                "hover:bg-indigo-50 hover:text-indigo-700 dark:hover:bg-indigo-900/40 dark:hover:text-indigo-100",
                                                isActive
                                                    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-50"
                                                    : "text-gray-700 dark:text-gray-300",
                                            ].join(" ")
                                        }
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{item.label}</span>
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Infos user + Logout */}
                <div className="border-t border-gray-200 dark:border-gray-800 px-3 py-3">
                    {user && (
                        <div className="mb-2 flex items-center gap-2 rounded-lg px-3 py-2 text-xs bg-gray-100 dark:bg-gray-900/70">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-semibold">
                                {user.first_name?.[0] || user.username?.[0] || "U"}
                            </div>
                            <div className="flex flex-col">
                <span className="font-medium truncate">
                  {user.first_name || user.username}
                </span>
                                <span className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                  {roles[0]}
                </span>
                            </div>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={logoutMutation.isLoading}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium
                       text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30
                       disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <LogOut className="h-4 w-4" />
                        <span>{logoutMutation.isLoading ? "Déconnexion..." : "Logout"}</span>
                    </button>
                </div>
            </aside>

            {/* Contenu principal */}
            <div className="flex flex-1 flex-col pl-64">
                <header className="h-16 border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-950/70 backdrop-blur-md flex items-center px-6 justify-between">
                    <h1 className="text-lg font-semibold tracking-wide">
                        Admin
                    </h1>
                </header>

                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
