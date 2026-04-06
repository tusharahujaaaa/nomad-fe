import { Card } from "@/components/ui/card";
import { AlertCircle, TrendingUp } from "lucide-react";

interface HeroCardProps {
  safeToSpend: number;
  remaining: number;
  isWithinLimit: boolean;
  currency?: string;
}

export function HeroCard({
  safeToSpend,
  remaining,
  isWithinLimit,
  currency = "₹",
}: HeroCardProps) {
  return (
    <Card className="col-span-full bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 border-primary/20 overflow-hidden">
      <div className="p-8">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Safe-to-Spend Balance
            </p>
            <h2 className="text-5xl font-bold text-primary">
              {currency}
              {safeToSpend.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>
          <div
            className={`p-3 rounded-lg ${
              isWithinLimit
                ? "bg-success/20"
                : "bg-destructive/20"
            }`}
          >
            <TrendingUp
              className={`h-6 w-6 ${
                isWithinLimit ? "text-success" : "text-destructive"
              }`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Remaining
            </p>
            <p className="text-2xl font-semibold text-foreground">
              {currency}
              {remaining.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Status
            </p>
            <p
              className={`text-lg font-semibold ${
                isWithinLimit ? "text-success" : "text-destructive"
              }`}
            >
              {isWithinLimit ? "Safe" : "Exceeded"}
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-lg flex gap-3 ${
            isWithinLimit
              ? "bg-success/10 border border-success/30"
              : "bg-destructive/10 border border-destructive/30"
          }`}
        >
          <AlertCircle
            className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
              isWithinLimit ? "text-success" : "text-destructive"
            }`}
          />
          <p
            className={`text-sm font-medium ${
              isWithinLimit ? "text-success" : "text-destructive"
            }`}
          >
            {isWithinLimit
              ? "You are within your safe limit. Great spending habits!"
              : "You have exceeded your safe limit. Consider reviewing your expenses."}
          </p>
        </div>
      </div>
    </Card>
  );
}
