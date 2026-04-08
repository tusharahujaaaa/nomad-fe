import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  AlertCircle,
  Loader,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Trash2,
} from "lucide-react";
import { getTransactions, createTxn, deleteTxn } from "@/services/transaction";
import { getCategory } from "@/services/category";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAccount } from "@/services/account";

export interface Transaction {
  id: string;
  type: "income" | "expense";
  originalAmount: number;
  description: string;
  categoryId?: string;
  bank?: string;
  accountId?: string;
  category?: string;
  transactionDate: string;
}

export default function Transactions() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  // const [category, setCategory]=userState

  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [source, setSource] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("");
  const [bankList, setBankList] = useState([]);
  const [bank, setBank] = useState("");

  const [currency, setCurrency] = useState("INR");

  const fetchTxn = async () => {
    try {
      const res = await getTransactions();
      if (res?.data?.data) {
        setTransactions(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategory = async (type: string) => {
    try {
      const res = await getCategory(type);
      if (res?.data?.data) {
        setCategoryList(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBank = async () => {
    try {
      const res = await getAccount();
      if (res?.data?.data) {
        setBankList(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTxn();
    fetchBank();
  }, [navigate]);

  const handleAddIncome = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        type: "income",
        originalAmount: Number(amount),
        description,
        transactionDate: date,
        categoryId: category,
        bank,
        originalCurrency: currency,
      };
      
      await createTxn(payload);
      
      setAmount("");
      setDescription("");
      setCategory("");
      setBank("");
      setCurrency("INR");
      setDate(new Date().toISOString().split("T")[0]);
      setShowIncomeForm(false);
      fetchTxn();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        type: "expense",
        originalAmount: Number(amount),
        description,
        transactionDate: date,
        categoryId: category,
        originalCurrency: "INR",
      };
      
      await createTxn(payload);

      setAmount("");
      setDescription("");
      setCategory("");
      setDate(new Date().toISOString().split("T")[0]);
      setShowExpenseForm(false);
      fetchTxn();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTxn(id);
      fetchTxn();
    } catch (err) {
      console.error(err);
    }
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.originalAmount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.originalAmount, 0);

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Transactions</h1>
        <p className="text-muted-foreground">Manage your income and expenses</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-primary/10 bg-primary/5">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Income</p>
                <p className="text-2xl font-bold text-primary">
                  ₹
                  {totalIncome.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-primary opacity-30" />
            </div>
          </div>
        </Card>

        <Card className="border-destructive/10 bg-destructive/5">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Expenses</p>
                <p className="text-2xl font-bold text-destructive">
                  ₹
                  {totalExpenses.toLocaleString("en-IN", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>
              <ArrowDownLeft className="h-8 w-8 text-destructive opacity-30" />
            </div>
          </div>
        </Card>
      </div>

      {/* Add Transaction Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={() => {
            setShowIncomeForm(!showIncomeForm);
            setShowExpenseForm(false);
            fetchCategory("income");
          }}
          className="flex-1 h-10 text-base font-semibold"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Income
        </Button>
        <Button
          onClick={() => {
            setShowExpenseForm(!showExpenseForm);
            setShowIncomeForm(false);
            fetchCategory("expense");
          }}
          variant="outline"
          className="flex-1 h-10 text-base font-semibold"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Income Form */}
      {showIncomeForm && (
        <Card className="border-primary/10 bg-primary/5">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Add Income</h3>
            <form onSubmit={handleAddIncome} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Amount
                  </label>
                  <div className="flex gap-2">
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="w-[100px]">
                        <SelectValue placeholder="Currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">INR</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="h-10 flex-1"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Source
                  </label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>

                    <SelectContent>
                      {categoryList.map((c) => {
                        return (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <Input
                    type="text"
                    placeholder="Add notes"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-10"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Bank Account
                  </label>
                  <Select value={bank} onValueChange={setBank}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Bank Account" />
                    </SelectTrigger>

                    <SelectContent>
                      {bankList.map((c) => {
                        return (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1 h-10"
                  disabled={loading || !amount}
                >
                  {loading ? (
                    <>
                      <Loader className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Income"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-10"
                  onClick={() => setShowIncomeForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Expense Form */}
      {showExpenseForm && (
        <Card className="border-destructive/10 bg-destructive/5">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Add Expense</h3>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Amount
                  </label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="h-10"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Category
                  </label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>

                    <SelectContent>
                      {categoryList.map((c) => {
                        return (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <Input
                    type="text"
                    placeholder="Add notes"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="flex-1 h-10"
                  disabled={loading || !amount}
                >
                  {loading ? (
                    <>
                      <Loader className="h-4 w-4 mr-2 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Expense"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-10"
                  onClick={() => setShowExpenseForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </Card>
      )}

      {/* Transactions List */}
      <Card className="border-primary/10">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>

          {transactions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No transactions yet. Start by adding income or expenses.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`p-2 rounded-lg ${
                        transaction.type === "income"
                          ? "bg-primary/10"
                          : "bg-destructive/10"
                      }`}
                    >
                      {transaction.type === "income" ? (
                        <ArrowUpRight
                          className={`h-5 w-5 ${
                            transaction.type === "income"
                              ? "text-primary"
                              : "text-destructive"
                          }`}
                        />
                      ) : (
                        <ArrowDownLeft className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">
                        {transaction.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.categoryId || "Uncategorized"} •{" "}
                        {new Date(
                          transaction.transactionDate,
                        ).toLocaleDateString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <p
                      className={`text-lg font-bold ${
                        transaction.type === "income"
                          ? "text-primary"
                          : "text-destructive"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}₹
                      {transaction.originalAmount.toLocaleString("en-IN", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(transaction.id)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
