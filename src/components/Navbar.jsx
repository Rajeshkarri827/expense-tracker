import { NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
  { to: "/", label: "Dashboard", icon: "⊞" },
  { to: "/analytics", label: "Analytics", icon: "◈" },
  { to: "/expenses", label: "Expenses", icon: "≡" },
  { to: "/add", label: "Add Expense", icon: "+" },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">₹</span>
        <span className="brand-name">SpendSmart</span>
      </div>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              <span className="nav-icon">{l.icon}</span>
              <span className="nav-label">{l.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}