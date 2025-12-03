import { create } from "zustand";

const useDashboardStore = create((set) => ({
    kpis: {
        total_clients: 0,
        open_leads: 0,
        open_orders: 0,
        open_claims: 0,
    },

    latestLeads: [],
    latestOrders: [],
    latestClaims: [],

    setDashboard: (data) => {
        console.log("[dashboardStore] setDashboard called with:", data);

        set((state) => ({
            kpis: {
                total_clients:
                    data?.kpis?.total_clients ?? state.kpis.total_clients,
                open_leads:
                    data?.kpis?.open_leads ?? state.kpis.open_leads,
                open_orders:
                    data?.kpis?.open_orders ?? state.kpis.open_orders,
                open_claims:
                    data?.kpis?.open_claims ?? state.kpis.open_claims,
            },

            // conversion snake_case → camelCase
            latestLeads: data?.latest_leads ?? state.latestLeads,
            latestOrders: data?.latest_orders ?? state.latestOrders,
            latestClaims: data?.latest_claims ?? state.latestClaims,
        }));
    },

    resetDashboard: () => {
        console.log("[dashboardStore] resetDashboard called");

        set({
            kpis: {
                total_clients: 0,
                open_leads: 0,
                open_orders: 0,
                open_claims: 0,
            },
            latestLeads: [],
            latestOrders: [],
            latestClaims: [],
        });
    },
}));

export default useDashboardStore;
