import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAccount } from "@/services/account";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, Loader, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Account() {
  const navigate = useNavigate();
  const [accountList, setAccountList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalBalance, setTotalBalance] = useState(0);
  const [showAccountForm, setShowAccountForm] = useState(false);
  const [name, setName] = useState("");
  const [balance, setBalance] = useState(0);

  const fetxhAcc = async () => {
    try {
      const res = await getAccount();
      const accounts = res.data.data;
      setAccountList(accounts);
      const total = accounts.reduce(
        (sum: number, a: any) => sum + (a.balance ?? 0),
        0,
      );
      setTotalBalance(total);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetxhAcc();
  }, []);
  return (
    <div className="max-w-4xl space-y-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Account</h1>
        <p className="text-muted-foreground">Manage your account</p>
      </div>
      {/* Stats Card */}
      <Card className="border-primary/10 bg-primary/5">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Balance</p>
              <p className="text-2xl font-bold text-primary">
                ₹{totalBalance.toLocaleString("en-IN")}
              </p>
            </div>
            <ArrowUpRight className="h-8 w-8 text-primary opacity-30" />
          </div>
        </div>
      </Card>
      {/* Add Account Button */}
      <div className="flex gap-3">
        <Button
          onClick={() => {
            setShowAccountForm(true);
          }}
          className="h-10 text-base font-semibold"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Accout
        </Button>
      </div>
      {/* Account Form */}
      {showAccountForm && (
        <Card className="border-primary/10 bg-primary/5">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Add Account</h3>
            <form action="" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="">Name</label>
                  <Input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="">Balance</label>
                  <Input
                    type="number"
                    placeholder="Enter Balance"
                    value={balance}
                    onChange={(e) => setBalance(Number(e.target.value))}
                    required
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    type="submit"
                    className="flex-1 h-10"
                    disabled={loading || !balance}
                  >
                    {loading ? (
                      <>
                        <Loader className="h-4 w-4 mr-2 animate-spin" />
                        Adding...
                      </>
                    ) : (
                      "Add Account"
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="h-10"
                    onClick={() => setShowAccountForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </Card>
      )}
      {/* Accout List */}
      <Card className="border-primary/10">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Accounts</h3>
          <div className="space-y-4">
            {accountList.map((acc: any) => (
              <div key={acc.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{acc.name}</p>
                  <p className="text-xs text-muted-foreground">{acc.type}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">₹{acc.balance}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
