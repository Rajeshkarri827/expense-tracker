import { useMemo, useState } from "react";
import "./Dashboard.css";

const CATEGORY_COLORS = {
  Food: "#f59e0b", Travel: "#3b82f6",
  Shopping: "#8b5cf6", Bills: "#ef4444", Other: "#10b981"
};

export default function Dashboard({ expenses, budget, setBudget }) {
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState("");

  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount), 0),
    [expenses]
  );

  const remaining = budget !== "" ? budget - total : null;
  const percentage = budget ? Math.min((total / budget) * 100, 100) : 0;
  const recent = expenses.slice(0, 5);

  const handleSet = () => {
    if (!input || Number(input) <= 0) return;
    setBudget(Number(input));
    setInput("");
    setEditing(false);
  };

  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>

      <div className="cards-grid">
        <div className="card">
          <span className="card-label">Monthly Budget</span>
          {editing ? (
            <div className="budget-edit">
              <input
                className="budget-input"
                type="number"
                placeholder="Enter amount"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSet()}
                autoFocus
              />
              <button className="set-btn" onClick={handleSet}>Set</button>
              <button className="cancel-btn" onClick={() => setEditing(false)}>✕</button>
            </div>
          ) : (
            <div className="budget-display">
              <span className="card-value">
                {budget ? `₹${Number(budget).toLocaleString()}` : "Not set"}
              </span>
              <button className="edit-btn" onClick={() => { setInput(budget || ""); setEditing(true); }}>
                {budget ? "Edit" : "Set"}
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <span className="card-label">Total Spent</span>
          <span className="card-value spent">₹{total.toLocaleString()}</span>
        </div>

        <div className="card">
          <span className="card-label">Remaining</span>
          <span className="card-value" style={{ color: remaining === null ? "#8892a4" : remaining < 0 ? "#ef4444" : "#10b981" }}>
            {remaining === null ? "—" : `₹${remaining.toLocaleString()}`}
          </span>
        </div>

        <div className="card">
          <span className="card-label">Transactions</span>
          <span className="card-value">{expenses.length}</span>
        </div>
      </div>

      {budget ? (
        <div className="progress-section">
          <div className="progress-info">
            <span>Budget Used</span>
            <span>{percentage.toFixed(1)}%</span>
          </div>
          <div className="progress-wrap">
            <div
              className="progress-fill"
              style={{
                width: `${percentage}%`,
                background: percentage > 90 ? "#ef4444" : percentage > 70 ? "#f59e0b" : "#3b82f6"
              }}
            />
          </div>
        </div>
      ) : null}

      <div className="recent-section">
        <h2 className="section-title">Recent Expenses</h2>
        {recent.length === 0 ? (
          <p className="empty">No expenses yet. Go add one!</p>
        ) : (
          recent.map((e) => (
            <div key={e.id} className="recent-item">
              <div className="recent-left">
                <span
                  className="badge"
                  style={{ background: CATEGORY_COLORS[e.category] + "22", color: CATEGORY_COLORS[e.category] }}
                >
                  {e.category}
                </span>
                <div>
                  <p className="recent-name">{e.name}</p>
                  <p className="recent-date">
                    {new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
              <span className="recent-amount">₹{Number(e.amount).toLocaleString()}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}