import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAccount } from "@/services/account";
import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function Account() {
  const navigate = useNavigate();
  const [accountList, setAccountList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(0);

  const fetxhAcc = async () => {
    try {
      const res = await getAccount();
      setAccountList(res.data.data);
      const balance = accountList.map((a) => a.balance);
      console.log(balance);
      // setBalance(accountList.map((a)=>))
    } catch (err) {
    } finally {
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-primary/10 bg-primary/5">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold text-primary">₹</p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-primary opacity-30" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
