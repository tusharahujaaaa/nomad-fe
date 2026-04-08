import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface AiInsightsProps {
  insights: string[];
}

export function AiInsights({ insights }: AiInsightsProps) {
  if (!insights || insights.length === 0) {
    return null;
  }

  return (
    <Card className="border-primary/30 bg-primary/5 shadow-lg shadow-primary/5">
      <div className="p-6 border-b border-primary/10 bg-primary/10">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-bold text-primary">AI Financial Advisor</h3>
        </div>
        <p className="text-xs text-primary/80 mt-1">Personalized guidance based on your activity</p>
      </div>
      <div className="p-6 space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="flex gap-3 items-start bg-background p-4 rounded-lg border border-border/50">
            <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
              {index + 1}
            </div>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {insight}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
