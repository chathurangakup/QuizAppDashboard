"use client";

import { CreditCard, FileText, Shield, Users } from "lucide-react";
import { useEffect } from "react";
import StatCard from "../../components/dashboard/StatCard";
import TopQuizzes from "../../components/dashboard/TopQuizz";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchDashboardStats } from "../../store/slices/dashboardSlice";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { stats, isLoading } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totalUsers || 0,
      icon: Users,
      change: "+12%",
      trend: "up" as const,
    },
    {
      title: "Active Quizzes",
      value: stats?.totalQuizzes || 0,
      icon: FileText,
      change: "+5%",
      trend: "up" as const,
    },
    {
      title: "Pending KYC",
      value: stats?.pendingKYC || 0,
      icon: Shield,
      change: "-3%",
      trend: "down" as const,
    },
    {
      title: "Total Revenue",
      value: `$${stats?.totalRevenue?.toLocaleString() || 0}`,
      icon: CreditCard,
      change: "+18%",
      trend: "up" as const,
    },
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-gray-600">
            Welcome back! Here's what's happening with your platform today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} loading={isLoading} />
        ))}
      </div>

      {/* Top Quizzes Section */}
      <TopQuizzes />
    </div>
  );
}
