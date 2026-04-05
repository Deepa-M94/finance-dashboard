import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";  // NEW
function App() {
  return (
    <div className="App">
      <Dashboard />
      <Insights />      {/* Step 2: Insights added */}
      <Transactions />
    </div>
  );
}

export default App;