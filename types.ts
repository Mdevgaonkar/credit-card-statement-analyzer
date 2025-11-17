// Fix: Define and export the Transaction interface to resolve the import error.
export interface Transaction {
  date: string;
  description: string;
  category: string;
  amount: number;
}

// New: Type for pie chart data
export interface SpendingByCategory {
  name: string;
  value: number;
}

// New: Type for bar chart data
export interface MonthlySpending {
  month: string;
  amount: number;
}


// Fix: Enhance AnalysisResult to include structured data from AI analysis.
export interface AnalysisResult {
  totalStatementAmount: number;
  totalFeesAndCharges: number;
  charges: Transaction[];
  // New: Add the full list of user spend transactions for drill-down.
  userSpends: Transaction[];
  spendingByCategory: SpendingByCategory[];
  monthlySpending: MonthlySpending[];
  extractedText: string;
}
