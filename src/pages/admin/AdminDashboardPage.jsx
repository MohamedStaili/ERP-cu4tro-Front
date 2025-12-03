import React from "react";
import { useAdminDashboard } from "../../api/dashboard/dashboard.queries";

const AdminDashboardPage = () => {

    const { data, isLoading, isError } = useAdminDashboard();

    if (isLoading) {
        return (
            <div className="text-sm text-gray-500 dark:text-gray-400">
                Chargement du dashboard...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="text-sm text-red-600">
                Impossible de charger les données du dashboard.
            </div>
        );
    }

    const kpis = data?.kpis || {};
    const latestLeads = data?.latestLeads || [];
    const latestOrders = data?.latestOrders || [];
    const latestClaims = data?.latestClaims || [];

    return (
        <div className="space-y-6">
            {/* KPIs */}
            {console.log(kpis)}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KpiCard label="Clients" value={kpis.total_clients} />
                <KpiCard label="Leads ouverts" value={kpis.open_leads} />
                <KpiCard label="Commandes en cours" value={kpis.open_orders} />
                <KpiCard label="Réclamations ouvertes" value={kpis.open_claims} />
            </div>

            {/* Listes récentes */}
            <div className="grid gap-6 lg:grid-cols-3">
                <Panel title="Derniers leads">
                    <SimpleTable
                        columns={["Email", "Operator", "Statut"]}
                        rows={latestLeads.map((l) => [
                            l.email,
                            l.operator || "-",
                            l.status,
                        ])}
                    />
                </Panel>

                <Panel title="Dernières commandes client">
                    <SimpleTable
                        columns={["Client", "Produit", "Statut"]}
                        rows={latestOrders.map((o) => [
                            o.client,
                            o.product,
                            o.status,
                        ])}
                    />
                </Panel>

                <Panel title="Dernières réclamations">
                    <SimpleTable
                        columns={["Client", "Statut", "Operator"]}
                        rows={latestClaims.map((c) => [
                            c.client,
                            c.status,
                            c.operator || "-",
                        ])}
                    />
                </Panel>
            </div>
        </div>
    );
};

// UI components unchanged
const KpiCard = ({ label, value }) => (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 px-4 py-3 shadow-sm">
        <div className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {label}
        </div>
        <div className="mt-1 text-2xl font-semibold">{value ?? 0}</div>
    </div>
);

const Panel = ({ title, children }) => (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 p-4 shadow-sm">
        <div className="mb-3 text-sm font-semibold">{title}</div>
        {children}
    </div>
);

const SimpleTable = ({ columns, rows }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full text-xs">
            <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 text-left text-[11px] uppercase text-gray-500 dark:text-gray-400">
                {columns.map((col) => (
                    <th key={col} className="px-2 py-1">
                        {col}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {rows.length === 0 && (
                <tr>
                    <td
                        colSpan={columns.length}
                        className="px-2 py-3 text-center text-xs text-gray-400"
                    >
                        Aucune donnée.
                    </td>
                </tr>
            )}
            {rows.map((row, idx) => (
                <tr
                    key={idx}
                    className="border-b border-gray-100 dark:border-gray-900/60 last:border-0"
                >
                    {row.map((cell, i) => (
                        <td key={i} className="px-2 py-1.5 text-xs">
                            {cell}
                        </td>
                    ))}
                </tr>
            ))}
            </tbody>
        </table>
    </div>
);

export default AdminDashboardPage;
