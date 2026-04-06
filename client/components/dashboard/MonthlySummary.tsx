import { Card } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

interface MonthlySummaryProps {
  monthName: string;
  income: number;
  expenses: number;
  currency?: string;
}

export function MonthlySummary({
  monthName,
  income,
  expenses,
  currency = "₹",
}: MonthlySummaryProps) {
  const savings = income - expenses;
  const savingsPercent = income > 0 ? (savings / income) * 100 : 0;

  return (
    <Card className="border-primary/10">
      <div className="p-6">
        <h3 className="text-lg font-bold mb-6">{monthName} Summary</h3>

        <div className="space-y-4">
          {/* Income */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-primary/5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20">
                <ArrowUpRight className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Income</p>
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {income.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Expenses */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-destructive/20">
                <ArrowDownLeft className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expenses</p>
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {expenses.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Savings */}
          <div className="flex items-center justify-between p-4 rounded-lg bg-accent/5 border-2 border-accent/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/20">
                <ArrowUpRight className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Net Savings</p>
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {savings.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
            </div>
            <p className="text-sm font-semibold text-accent">
              {savingsPercent.toFixed(1)}% saved
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
