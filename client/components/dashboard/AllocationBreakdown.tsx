import { Card } from "@/components/ui/card";

interface AllocationProps {
  tax: number;
  savings: number;
  spendable: number;
  currency?: string;
}

export function AllocationBreakdown({
  tax,
  savings,
  spendable,
  currency = "₹",
}: AllocationProps) {
  const total = tax + savings + spendable;
  const taxPercent = total > 0 ? (tax / total) * 100 : 0;
  const savingsPercent = total > 0 ? (savings / total) * 100 : 0;
  const spendablePercent = total > 0 ? (spendable / total) * 100 : 0;

  return (
    <Card className="border-primary/10">
      <div className="p-6">
        <h3 className="text-lg font-bold mb-6">Income Allocation</h3>

        <div className="space-y-6">
          {/* Tax */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <span className="text-sm font-medium">Tax</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {tax.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {taxPercent.toFixed(1)}%
                </p>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-destructive h-full rounded-full transition-all duration-300"
                style={{ width: `${taxPercent}%` }}
              />
            </div>
          </div>

          {/* Savings */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="text-sm font-medium">Savings</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {savings.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {savingsPercent.toFixed(1)}%
                </p>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-accent h-full rounded-full transition-all duration-300"
                style={{ width: `${savingsPercent}%` }}
              />
            </div>
          </div>

          {/* Spendable */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm font-medium">Spendable</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-foreground">
                  {currency}
                  {spendable.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
                <p className="text-xs text-muted-foreground">
                  {spendablePercent.toFixed(1)}%
                </p>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300"
                style={{ width: `${spendablePercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              Total Income
            </span>
            <span className="text-lg font-bold text-foreground">
              {currency}
              {total.toLocaleString("en-IN", {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
