import { RequestHandler } from "express";

interface Transaction {
  id: string;
  type: "income" | "expense";
  amount: number;
  description: string;
  date: string;
  category?: string;
}

// Mock transactions data - in production, this would be stored in a database
let transactions: Transaction[] = [
  {
    id: "1",
    type: "income",
    amount: 50000,
    description: "Freelance Project",
    date: "2024-04-15",
    category: "Project Work",
  },
  {
    id: "2",
    type: "expense",
    amount: 2500,
    description: "Lunch",
    date: "2024-04-14",
    category: "Food",
  },
  {
    id: "3",
    type: "income",
    amount: 30000,
    description: "Consultation",
    date: "2024-04-10",
    category: "Consulting",
  },
  {
    id: "4",
    type: "expense",
    amount: 5000,
    description: "Internet Bill",
    date: "2024-04-08",
    category: "Utilities",
  },
];

export const handleGetTransactions: RequestHandler = (_req, res) => {
  res.json({ transactions });
};

export const handleAddTransaction: RequestHandler = (req, res) => {
  const { type, amount, description, date, category } = req.body;

  // Validation
  if (
    !type ||
    !amount ||
    !description ||
    !date ||
    (type !== "income" && type !== "expense")
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  if (typeof amount !== "number" || amount <= 0) {
    return res.status(400).json({ error: "Amount must be a positive number" });
  }

  const newTransaction: Transaction = {
    id: Date.now().toString(),
    type,
    amount,
    description,
    date,
    category: category || (type === "income" ? "Income" : "Expense"),
  };

  transactions.push(newTransaction);

  res.status(201).json({
    message: "Transaction added successfully",
    transaction: newTransaction,
  });
};
