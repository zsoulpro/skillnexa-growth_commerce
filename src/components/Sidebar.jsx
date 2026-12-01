import { useEffect, useState } from "react";
import logo from "../assets/logo.svg";
import "./Sidebar.css";

const links = [
  { id: "overview", label: "Overview", short: "O" },
  { id: "transactions", label: "Transactions", short: "T" },
];

export default function Sidebar() {
  const [active, setActive] = useState(
    () => window.location.hash.replace("#", "") || "overview",
  );

  useEffect(() => {
    const onHash = () =>
      setActive(window.location.hash.replace("#", "") || "overview");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img className="sidebar__logo" src={logo} alt="" />
        <div className="sidebar__brand-text">
          <span className="sidebar__name">Growth</span>
          <span className="sidebar__sub">COMMERCE</span>
        </div>
      </div>
      <nav aria-label="Main">
        <ul className="sidebar__list">
          {links.map((l) => (
            <li key={l.id}>
              <a
                className={`sidebar__link${active === l.id ? " is-active" : ""}`}
                href={`#${l.id}`}
                aria-label={l.label}
                aria-current={active === l.id ? "page" : undefined}
              >
                <span className="sidebar__full" aria-hidden="true">
                  {l.label}
                </span>
                <span className="sidebar__short" aria-hidden="true">
                  {l.short}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
