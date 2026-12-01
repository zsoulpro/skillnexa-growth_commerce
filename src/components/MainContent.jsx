import "./MainContent.css";
import SummaryCard from "./SummaryCard.jsx";
import TransactionTable from "./TransactionTable.jsx";

// Adjust these filenames to match your src/assets folder
import pendingIcon from "../assets/pending.svg";
import refundedIcon from "../assets/refund.svg";
import revenueIcon from "../assets/revenue.svg";
import transactionsIcon from "../assets/orders.svg";

const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export default function MainContent({ transactions }) {
  const sorted = [...transactions].sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      b.id.localeCompare(a.id, undefined, { numeric: true }),
  );

  const paidRevenue = transactions
    .filter((t) => t.status === "Paid")
    .reduce((sum, t) => sum + t.amount, 0);
  const pending = transactions.filter((t) => t.status === "Pending").length;
  const refunded = transactions.filter((t) => t.status === "Refunded").length;

  return (
    <main className="main">
      <section
        id="overview"
        className="main__section"
        aria-labelledby="overview-title"
      >
        <h1 id="overview-title" className="main__title">
          Sales overview
        </h1>
        <p className="main__meta">November 2026 • USD</p>
        <div className="main__cards">
          <SummaryCard
            title="Paid revenue"
            value={usd0.format(paidRevenue)}
            icon={revenueIcon}
          />
          <SummaryCard
            title="Transactions"
            value={transactions.length}
            icon={transactionsIcon}
          />
          <SummaryCard title="Pending" value={pending} icon={pendingIcon} />
          <SummaryCard title="Refunded" value={refunded} icon={refundedIcon} />
        </div>
      </section>

      <section id="transactions" className="panel" aria-labelledby="tx-title">
        <h2 id="tx-title" className="panel__title">
          Recent transactions
        </h2>
        <p className="panel__meta">{sorted.length} records • Latest first</p>
        <p className="panel__hint">
          Scroll table horizontally to view all fields
        </p>
        <TransactionTable transactions={sorted} />
      </section>
    </main>
  );
}
