import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/biography", label: "Biography" },
  { to: "/timeline", label: "Timeline" },
  { to: "/gallery", label: "Gallery" },
  { to: "/tributes", label: "Tributes" },
  { to: "/legacy", label: "Legacy" },
  { to: "/links", label: "Archive" }
];

export default function Nav() {
  return (
    <nav className="nav">
      <NavLink to="/" className="nav__brand">
        Olashore
        <small>1935 — 2012</small>
      </NavLink>
      <div className="nav__links">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => "nav__link" + (isActive ? " active" : "")}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
