import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { transactions } from "../data/transactions";

function Chart() {
  const data = [
    {
      name: "Income",
      value: transactions
        .filter((t) => t.type === "income")
        .reduce((a, b) => a + b.amount, 0),
    },
    {
      name: "Expense",
      value: transactions
        .filter((t) => t.type === "expense")
        .reduce((a, b) => a + b.amount, 0),
    },
  ];

  const COLORS = ["#22c55e", "#ef4444"];

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Spending Chart</h2>

      <PieChart width={300} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default Chart;