import { RequestHandler } from "express";

// Mock data - in production, this would come from a database
const dashboardData = {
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
};

const trendData = [
  { month: "Oct", income: 140000, expenses: 85000 },
  { month: "Nov", income: 155000, expenses: 92000 },
  { month: "Dec", income: 180000, expenses: 110000 },
  { month: "Jan", income: 160000, expenses: 98000 },
  { month: "Feb", income: 150000, expenses: 88000 },
  { month: "Mar", income: 150000, expenses: 95000 },
];

export const handleGetDashboard: RequestHandler = (_req, res) => {
  res.json(dashboardData);
};

export const handleGetTrend: RequestHandler = (_req, res) => {
  res.json({ trendData });
};

export const handleGetMonthlySummary: RequestHandler = (_req, res) => {
  res.json({
    month: dashboardData.currentMonth,
    income: dashboardData.monthlyIncome,
    expenses: dashboardData.monthlyExpenses,
    savings: dashboardData.monthlyIncome - dashboardData.monthlyExpenses,
  });
};
