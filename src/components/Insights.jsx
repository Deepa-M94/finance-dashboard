import { transactions } from "../data/transactions";

function Insights() {
  const expenseData = transactions.filter(t => t.type === "expense");

  // Total expense
  const totalExpense = expenseData.reduce((a, b) => a + b.amount, 0);

  // Highest expense
  const highest = expenseData.reduce((prev, curr) =>
    prev.amount > curr.amount ? prev : curr
  );

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Insights</h2>

      <p className="mb-2">
        💰 Total Expenses: ₹{totalExpense}
      </p>

      <p className="mb-2">
        🔥 Highest Spending: {highest.category} (₹{highest.amount})
      </p>

      <p>
        📊 Observation: You are spending more on{" "}
        <strong>{highest.category}</strong>
      </p>
    </div>
  );
}

export default Insights;