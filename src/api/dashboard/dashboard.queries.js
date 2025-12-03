import { useQuery } from "@tanstack/react-query";
import { getAdminDashboard } from "./dashboard.api";
import { queryKeys } from "../queryKeys";

export const useAdminDashboard = () => {
    return useQuery({
        queryKey: [queryKeys.dashboard],
        queryFn: async () => {
            console.log("[useAdminDashboard] fetching /api/admins/dashboard/");
            const data = await getAdminDashboard();
            console.log("[useAdminDashboard] data received:", data);
            return data;
        },
        staleTime: 60 * 1000,
        refetchInterval: 60 * 1000,
        onError: (error) => {
            console.error("[useAdminDashboard] error:", error);
        },
    });
};
