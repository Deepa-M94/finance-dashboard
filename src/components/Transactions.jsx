import { useState } from "react";
import { transactions } from "../data/transactions";

function Transactions() {
  const [search, setSearch] = useState("");

  const filteredData = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      {/* 🔍 Search Input */}
      <input
        type="text"
        placeholder="Search by category..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Date</th>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t) => (
            <tr key={t.id} className="text-center border-t">
              <td className="p-2">{t.date}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;