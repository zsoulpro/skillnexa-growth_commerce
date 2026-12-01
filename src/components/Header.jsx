import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div>
        <p className="header__title">
          <span className="header__title-mobile">Growth Commerce</span>
          <span className="header__title-desktop">Sales workspace</span>
        </p>
        <p className="header__sub">Internal analytics</p>
      </div>
      <p className="header__user">Admin</p>
    </header>
  );
}