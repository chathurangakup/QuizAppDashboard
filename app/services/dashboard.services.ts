import api from "./api";

export const dashboardService = {
  getStats: () => api.get("/dashboard/stats"),

  getRecentActivities: () => api.get("/dashboard/activities"),

  getRevenueData: (period: string) =>
    api.get(`/dashboard/revenue?period=${period}`),

  getQuickStats: () => api.get("/dashboard/quick-stats"),

  getActivityFeed: (limit?: number) =>
    api.get(`/dashboard/activity-feed${limit ? `?limit=${limit}` : ""}`),
};
