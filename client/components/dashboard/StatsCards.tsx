import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, PiggyBank } from "lucide-react";

interface Stat {
  label: string;
  value: number;
  currency?: string;
  icon: React.ReactNode;
  trend?: number; // percentage change
  color: "primary" | "accent" | "success" | "destructive";
}

interface StatsCardsProps {
  stats: Stat[];
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="overflow-hidden border-primary/10 hover:border-primary/30 transition-colors"
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg bg-${stat.color}/10`}>
                {stat.icon}
              </div>
              {stat.trend !== undefined && (
                <div className="flex items-center gap-1">
                  {stat.trend >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-success" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive" />
                  )}
                  <span
                    className={`text-xs font-semibold ${
                      stat.trend >= 0 ? "text-success" : "text-destructive"
                    }`}
                  >
                    {Math.abs(stat.trend)}%
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <h3 className="text-2xl font-bold text-foreground">
              {stat.currency || "₹"}
              {stat.value.toLocaleString("en-IN", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </h3>
          </div>
        </Card>
      ))}
    </div>
  );
}
