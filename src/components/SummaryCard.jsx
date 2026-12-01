import "./SummaryCard.css";

export default function SummaryCard({ title, value, icon }) {
  return (
    <article className="card">
      <span className="card__icon">
        <img src={icon} alt="" aria-hidden="true" width="16" height="16" />
      </span>
      <h2 className="card__title">{title}</h2>
      <p className="card__value">{value}</p>
    </article>
  );
}