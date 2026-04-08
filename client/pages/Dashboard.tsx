import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { HeroCard } from "@/components/dashboard/HeroCard";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { AllocationBreakdown } from "@/components/dashboard/AllocationBreakdown";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { MonthlySummary } from "@/components/dashboard/MonthlySummary";
import { TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { getDashboard, getMonthlySummary } from "@/services/dashboard";
import { getAiInsights } from "@/services/ai";
import { AiInsights } from "@/components/dashboard/AiInsights";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [data, setData] = useState<any>(null);
  const [stats, setStats] = useState([]);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchData = async () => {
      try {
        const [dashRes, monthlyRes, aiRes] = await Promise.all([
          getDashboard().catch(e => { console.error(e); return null; }),
          getMonthlySummary().catch(e => { console.error(e); return null; }),
          getAiInsights().catch(e => { console.error(e); return null; }),
        ]);

        if (dashRes?.data) {
          const fetchedData = dashRes.data.data || dashRes.data;
          setDashboardData(fetchedData);
          setData(fetchedData);
          setStats([
            {
              label: "Total Income",
              value: fetchedData.totalIncome,
              icon: <TrendingUp className="h-5 w-5 text-primary" />,
              trend: 5,
              color: "primary" as const,
            },
            {
              label: "Total Expenses",
              value: fetchedData.totalExpenses,
              icon: <TrendingDown className="h-5 w-5 text-destructive" />,
              trend: -3,
              color: "destructive" as const,
            },
            {
              label: "Total Savings",
              value: fetchedData.savingsAmount || 0,
              icon: <PiggyBank className="h-5 w-5 text-accent" />,
              trend: 8,
              color: "accent" as const,
            },
          ]);
        }

        if (monthlyRes?.data) {
          const monthlyPayload = monthlyRes.data.data || monthlyRes.data;
          let finalTrendData: any[] = [];
          if (Array.isArray(monthlyPayload)) {
            finalTrendData = monthlyPayload;
          } else if (monthlyPayload.incomeByMonth || monthlyPayload.expensesByMonth) {
            const incArr = monthlyPayload.incomeByMonth || [];
            const expArr = monthlyPayload.expensesByMonth || [];
            const len = Math.max(incArr.length, expArr.length);
            for (let i = 0; i < len; i++) {
              finalTrendData.push({
                month: incArr[i]?.month || expArr[i]?.month || `M${i + 1}`,
                income: incArr[i]?.amount ?? incArr[i] ?? 0,
                expenses: expArr[i]?.amount ?? expArr[i] ?? 0,
              });
            }
          } else {
             // Fallback attempt to see if there's a trendData key
             finalTrendData = monthlyPayload.trendData || [];
          }
          setTrendData(finalTrendData);
        }

        if (aiRes?.data) {
           const insightsPayload = aiRes.data.data || aiRes.data;
           setAiInsights(insightsPayload.insights || []);
        }

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [navigate]);

  if (loading || !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <div className="grid grid-cols-1 gap-6">
        <HeroCard
          safeToSpend={dashboardData.safeToSpend || 0}
          remaining={dashboardData.remainingSafeToSpend || 0}
          isWithinLimit={(dashboardData.remainingSafeToSpend || 0) >= 0}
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
          monthName={
            dashboardData.currentMonth ||
            new Date().toLocaleString("default", { month: "long" })
          }
          income={dashboardData.currentMonthIncome || 0}
          expenses={dashboardData.currentMonthExpenses || 0}
        />
      </div>

      {/* Trend Chart */}
      <TrendChart data={trendData} />

      {/* AI Financial Advisor */}
      {aiInsights.length > 0 && <AiInsights insights={aiInsights} />}
    </div>
  );
}
