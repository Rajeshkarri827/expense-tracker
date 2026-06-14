import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddExpense.css";

const CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Other"];
const empty = { name: "", amount: "", category: "Food", date: "" };

export default function AddExpense({ onAdd }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.name.trim()) return setError("Enter expense name.");
    if (!form.amount || Number(form.amount) <= 0) return setError("Enter valid amount.");
    if (!form.date) return setError("Select a date.");
    if (!form.category.trim()) return setError("Select or type a category.");
    onAdd(form);
    setSuccess(true);
    setForm(empty);
    setError("");
    setTimeout(() => {
      setSuccess(false);
      navigate("/expenses");
    }, 1200);
  };

  return (
    <div className="add-page">
      <h1 className="page-title">Add Expense</h1>
      <div className="add-card">
        {error && <p className="error">{error}</p>}
        {success && <p className="success">✓ Expense added! Redirecting...</p>}

        <div className="field">
          <label className="field-label">Expense Name</label>
          <input
            className="field-input"
            name="name"
            placeholder="e.g. Lunch, Uber, Netflix"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label className="field-label">Amount (₹)</label>
          <input
            className="field-input"
            name="amount"
            type="number"
            placeholder="0"
            value={form.amount}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label className="field-label">Category</label>
          <div className="category-grid">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`cat-btn ${form.category === c ? "selected" : ""}`}
                onClick={() => setForm((prev) => ({ ...prev, category: c }))}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            className="field-input"
            name="category"
            placeholder="Or type a custom category..."
            value={CATEGORIES.includes(form.category) ? "" : form.category}
            onChange={handleChange}
            style={{ marginTop: "10px" }}
          />
          {!CATEGORIES.includes(form.category) && form.category !== "" && (
            <p style={{ fontSize: "12px", color: "#3b82f6", marginTop: "4px" }}>
              Custom: {form.category}
            </p>
          )}
        </div>

        <div className="field">
          <label className="field-label">Date</label>
          <input
            className="field-input"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          + Add Expense
        </button>
      </div>
    </div>
  );
}