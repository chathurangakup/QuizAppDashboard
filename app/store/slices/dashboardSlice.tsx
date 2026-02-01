import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { DashboardStats } from "../../types";

interface DashboardState {
  stats: DashboardStats | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DashboardState = {
  stats: null,
  isLoading: false,
  error: null,
};

export const fetchDashboardStats = createAsyncThunk(
  "dashboard/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      // For now, return mock data. Replace with actual API call when backend is ready
      const mockStats: DashboardStats = {
        totalUsers: 12543,
        activeUsers: 8942,
        totalQuizzes: 324,
        pendingKYC: 23,
        totalWithdrawals: 456,
        totalRevenue: 125430,
        recentActivities: [
          {
            id: "1",
            user: "John Doe",
            action: "User registration",
            timestamp: "2024-01-15T10:30:00Z",
            ipAddress: "192.168.1.1",
          },
          {
            id: "2",
            user: "Admin User",
            action: "KYC Approved",
            timestamp: "2024-01-15T09:15:00Z",
            ipAddress: "192.168.1.2",
          },
          {
            id: "3",
            user: "Sarah Johnson",
            action: "Quiz completed",
            timestamp: "2024-01-15T08:45:00Z",
            ipAddress: "192.168.1.3",
          },
          {
            id: "4",
            user: "Mike Wilson",
            action: "Withdrawal requested",
            timestamp: "2024-01-15T08:30:00Z",
            ipAddress: "192.168.1.4",
          },
          {
            id: "5",
            user: "Emma Davis",
            action: "KYC submitted",
            timestamp: "2024-01-15T07:15:00Z",
            ipAddress: "192.168.1.5",
          },
        ],
      };

      // Uncomment when API is ready:
      // const response = await dashboardService.getStats();
      // return response.data;

      return mockStats;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch dashboard stats",
      );
    }
  },
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    clearDashboardError: (state) => {
      state.error = null;
    },
    resetDashboard: (state) => {
      state.stats = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardStats.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload;
      })
      .addCase(fetchDashboardStats.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearDashboardError, resetDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
