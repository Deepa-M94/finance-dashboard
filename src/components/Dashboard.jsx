import { transactions } from "../data/transactions";

function Dashboard() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-200 p-4 rounded">
          <h3>Total Income</h3>
          <p>₹{income}</p>
        </div>

        <div className="bg-red-200 p-4 rounded">
          <h3>Total Expense</h3>
          <p>₹{expense}</p>
        </div>

        <div className="bg-blue-200 p-4 rounded">
          <h3>Balance</h3>
          <p>₹{income - expense}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;