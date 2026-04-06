import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HeroCard } from "@/components/dashboard/HeroCard";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { AllocationBreakdown } from "@/components/dashboard/AllocationBreakdown";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { MonthlySummary } from "@/components/dashboard/MonthlySummary";
import { TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    safeToSpend: 45000,
    remaining: 35000,
    isWithinLimit: true,
    totalIncome: 150000,
    totalExpenses: 95000,
    totalSavings: 55000,
    taxAmount: 22500,
    savingsAmount: 37500,
    spendableAmount: 90000,
    currentMonth: "April 2024",
    monthlyIncome: 150000,
    monthlyExpenses: 95000,
    trendData: [
      { month: "Oct", income: 140000, expenses: 85000 },
      { month: "Nov", income: 155000, expenses: 92000 },
      { month: "Dec", income: 180000, expenses: 110000 },
      { month: "Jan", income: 160000, expenses: 98000 },
      { month: "Feb", income: 150000, expenses: 88000 },
      { month: "Mar", income: 150000, expenses: 95000 },
    ],
  });

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Simulate API call to fetch dashboard data
    // Replace with actual API endpoint: GET /api/dashboard
    // const fetchData = async () => {
    //   try {
    //     const response = await fetch('/api/dashboard', {
    //       headers: { 'Authorization': `Bearer ${token}` }
    //     });
    //     const data = await response.json();
    //     setDashboardData(data);
    //   } catch (error) {
    //     console.error('Failed to fetch dashboard data:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchData();

    // For demo purposes, just show the data
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const stats = [
    {
      label: "Total Income",
      value: dashboardData.totalIncome,
      icon: <TrendingUp className="h-5 w-5 text-primary" />,
      trend: 5,
      color: "primary" as const,
    },
    {
      label: "Total Expenses",
      value: dashboardData.totalExpenses,
      icon: <TrendingDown className="h-5 w-5 text-destructive" />,
      trend: -3,
      color: "destructive" as const,
    },
    {
      label: "Total Savings",
      value: dashboardData.totalSavings,
      icon: <PiggyBank className="h-5 w-5 text-accent" />,
      trend: 8,
      color: "accent" as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="grid grid-cols-1 gap-6">
        <HeroCard
          safeToSpend={dashboardData.safeToSpend}
          remaining={dashboardData.remaining}
          isWithinLimit={dashboardData.isWithinLimit}
        />
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AllocationBreakdown
          tax={dashboardData.taxAmount}
          savings={dashboardData.savingsAmount}
          spendable={dashboardData.spendableAmount}
        />
        <MonthlySummary
          monthName={dashboardData.currentMonth}
          income={dashboardData.monthlyIncome}
          expenses={dashboardData.monthlyExpenses}
        />
      </div>

      {/* Trend Chart */}
      <TrendChart data={dashboardData.trendData} />
    </div>
  );
}
