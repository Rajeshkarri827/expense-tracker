import { useMemo } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from "recharts";
import "./Analytics.css";

const COLORS = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

const tooltipStyle = {
  backgroundColor: "#13151f",
  border: "1px solid #1e2130",
  borderRadius: "8px",
  color: "#f1f1f1"
};

export default function Analytics({ expenses }) {
  const categories = useMemo(() => {
    return [...new Set(expenses.map((e) => e.category))];
  }, [expenses]);

  const pieData = useMemo(() => {
    return categories.map((cat) => ({
      name: cat,
      value: expenses
        .filter((e) => e.category === cat)
        .reduce((sum, e) => sum + Number(e.amount), 0)
    })).filter((d) => d.value > 0);
  }, [expenses, categories]);

  const barData = useMemo(() => {
    return categories.map((cat) => ({
      name: cat,
      amount: expenses
        .filter((e) => e.category === cat)
        .reduce((sum, e) => sum + Number(e.amount), 0)
    }));
  }, [expenses, categories]);

  const lineData = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.date] = (map[e.date] || 0) + Number(e.amount);
    });
    return Object.entries(map)
      .sort(([a], [b]) => new Date(a) - new Date(b))
      .map(([date, amount]) => ({
        date: new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
        amount
      }));
  }, [expenses]);

  if (expenses.length === 0) {
    return (
      <div className="analytics">
        <h1 className="page-title">Analytics</h1>
        <p className="empty">No data yet. Add some expenses first.</p>
      </div>
    );
  }

  return (
    <div className="analytics">
      <h1 className="page-title">Analytics</h1>

      <div className="charts-grid">
        <div className="chart-card wide">
          <h2 className="chart-title">Spending by Category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => `₹${val.toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card wide">
          <h2 className="chart-title">Category Comparison</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2130" />
              <XAxis dataKey="name" tick={{ fill: "#8892a4", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8892a4", fontSize: 12 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => `₹${val.toLocaleString()}`} />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                {barData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full">
          <h2 className="chart-title">Daily Spending Trend</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2130" />
              <XAxis dataKey="date" tick={{ fill: "#8892a4", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8892a4", fontSize: 12 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val) => `₹${val.toLocaleString()}`} />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#3b82f6"
                strokeWidth={2.5}
                dot={{ fill: "#3b82f6", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}