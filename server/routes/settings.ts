import { RequestHandler } from "express";

// Mock settings data - in production, this would be stored in a database
let settingsData = {
  taxPercentage: 15,
  savingsPercentage: 25,
  currency: "₹",
};

export const handleGetSettings: RequestHandler = (_req, res) => {
  res.json(settingsData);
};

export const handleUpdateSettings: RequestHandler = (req, res) => {
  const { taxPercentage, savingsPercentage } = req.body;

  // Validation
  if (
    typeof taxPercentage !== "number" ||
    typeof savingsPercentage !== "number"
  ) {
    return res.status(400).json({ error: "Invalid input" });
  }

  if (taxPercentage < 0 || taxPercentage > 100) {
    return res.status(400).json({ error: "Tax percentage must be 0-100" });
  }

  if (savingsPercentage < 0 || savingsPercentage > 100) {
    return res
      .status(400)
      .json({ error: "Savings percentage must be 0-100" });
  }

  if (taxPercentage + savingsPercentage > 100) {
    return res
      .status(400)
      .json({ error: "Tax + Savings cannot exceed 100%" });
  }

  settingsData = {
    ...settingsData,
    taxPercentage,
    savingsPercentage,
  };

  res.json({
    message: "Settings updated successfully",
    settings: settingsData,
  });
};
