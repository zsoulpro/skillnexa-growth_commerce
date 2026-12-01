import "./TransactionTable.css";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export default function TransactionTable({ transactions }) {
  return (
    <div
      className="table-scroll"
      role="region"
      aria-label="Recent transactions table, scrollable"
      tabIndex={0}
    >
      <table className="table">
        <caption className="sr-only">Recent transactions, latest first</caption>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Date</th>
            <th scope="col">Product</th>
            <th scope="col">Amount</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <th scope="row" className="table__order">
                {t.id}
              </th>
              <td>{t.date}</td>
              <td>{t.product}</td>
              <td>{usd.format(t.amount)}</td>
              <td className={t.status === "Paid" ? "is-paid" : undefined}>
                {t.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
