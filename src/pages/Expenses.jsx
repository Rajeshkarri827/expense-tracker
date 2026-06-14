import { useState, useMemo } from "react";
import "./Expenses.css";

const CATEGORY_COLORS = [
  "#f59e0b", "#3b82f6", "#8b5cf6", "#ef4444",
  "#10b981", "#ec4899", "#14b8a6", "#f97316"
];

export default function Expenses({ expenses, onDelete }) {
  const [filter, setFilter] = useState("All");

  const categories = useMemo(() => {
    return ["All", ...new Set(expenses.map((e) => e.category))];
  }, [expenses]);

  const colorMap = useMemo(() => {
    const map = {};
    [...new Set(expenses.map((e) => e.category))].forEach((cat, i) => {
      map[cat] = CATEGORY_COLORS[i % CATEGORY_COLORS.length];
    });
    return map;
  }, [expenses]);

  const filtered = filter === "All"
    ? expenses
    : expenses.filter((e) => e.category === filter);

  const total = filtered.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="expenses-page">
      <h1 className="page-title">Expenses</h1>

      <div className="expenses-toolbar">
        <div className="filter-tabs">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-tab ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <span className="total-label">Total: ₹{total.toLocaleString()}</span>
      </div>

      <div className="expenses-list">
        {filtered.length === 0 ? (
          <p className="empty">No expenses found.</p>
        ) : (
          filtered.map((e) => (
            <div key={e.id} className="expense-row">
              <div className="expense-left">
                <span
                  className="badge"
                  style={{
                    background: (colorMap[e.category] || "#8892a4") + "22",
                    color: colorMap[e.category] || "#8892a4"
                  }}
                >
                  {e.category}
                </span>
                <div>
                  <p className="expense-name">{e.name}</p>
                  <p className="expense-date">
                    {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
              <div className="expense-right">
                <span className="expense-amount">₹{Number(e.amount).toLocaleString()}</span>
                <button className="delete-btn" onClick={() => onDelete(e.id)}>✕</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}