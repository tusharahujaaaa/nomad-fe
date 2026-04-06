import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { AlertCircle, Loader, CheckCircle } from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();
  const [taxPercentage, setTaxPercentage] = useState(15);
  const [savingsPercentage, setSavingsPercentage] = useState(25);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Fetch current settings
    // Replace with actual API endpoint: GET /api/settings
    // const fetchSettings = async () => {
    //   try {
    //     const response = await fetch('/api/settings', {
    //       headers: { 'Authorization': `Bearer ${token}` }
    //     });
    //     const data = await response.json();
    //     setTaxPercentage(data.taxPercentage);
    //     setSavingsPercentage(data.savingsPercentage);
    //   } catch (error) {
    //     console.error('Failed to fetch settings:', error);
    //   }
    // };
    // fetchSettings();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Validation
    if (taxPercentage < 0 || taxPercentage > 100) {
      setError("Tax percentage must be between 0 and 100");
      return;
    }

    if (savingsPercentage < 0 || savingsPercentage > 100) {
      setError("Savings percentage must be between 0 and 100");
      return;
    }

    if (taxPercentage + savingsPercentage > 100) {
      setError("Tax + Savings cannot exceed 100%");
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      // Replace with actual API endpoint: POST /api/settings
      // const response = await fetch('/api/settings', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`
      //   },
      //   body: JSON.stringify({
      //     taxPercentage,
      //     savingsPercentage
      //   })
      // });

      // For demo purposes
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to save settings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const spendablePercentage = 100 - taxPercentage - savingsPercentage;

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Configure your financial allocation preferences
        </p>
      </div>

      <Card className="border-primary/10">
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3">
                <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {success && (
              <div className="p-4 bg-success/10 border border-success/30 rounded-lg flex gap-3">
                <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                <p className="text-sm text-success">
                  Settings saved successfully!
                </p>
              </div>
            )}

            {/* Tax Percentage */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                Tax Percentage
              </label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={taxPercentage}
                    onChange={(e) => setTaxPercentage(Number(e.target.value))}
                    className="h-10"
                  />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-destructive">
                    {taxPercentage}%
                  </p>
                  <p className="text-xs text-muted-foreground">of income</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Amount allocated for taxes on every rupee earned
              </p>
            </div>

            {/* Savings Percentage */}
            <div>
              <label className="block text-sm font-semibold mb-3">
                Savings Percentage
              </label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={savingsPercentage}
                    onChange={(e) => setSavingsPercentage(Number(e.target.value))}
                    className="h-10"
                  />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-accent">
                    {savingsPercentage}%
                  </p>
                  <p className="text-xs text-muted-foreground">of income</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Amount allocated for savings on every rupee earned
              </p>
            </div>

            {/* Allocation Summary */}
            <div className="pt-6 border-t border-border">
              <h3 className="text-sm font-semibold mb-4">
                Your Allocation Breakdown
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/5">
                  <span className="text-sm font-medium">Tax</span>
                  <span className="font-semibold text-destructive">
                    {taxPercentage}%
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-accent/5">
                  <span className="text-sm font-medium">Savings</span>
                  <span className="font-semibold text-accent">
                    {savingsPercentage}%
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border-2 border-primary/30">
                  <span className="text-sm font-medium">Spendable</span>
                  <span className="font-semibold text-primary">
                    {spendablePercentage}%
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                The spendable portion is automatically calculated as the
                remaining percentage
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                className="flex-1 h-10 text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Settings"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-10"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}
