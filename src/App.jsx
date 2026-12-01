import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import transactions from "./data/transactions.json";

export default function App() {
  return (
    <div className="app">
      <Sidebar />
      <Header />
      <MainContent transactions={transactions} />
    </div>
  );
}
