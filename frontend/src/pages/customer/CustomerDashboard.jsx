import React from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import "../../styles/dashboard.css";

const stats = [
  { label: "Total Orders", value: 12, icon: ClipboardList, tone: "orange" },
  { label: "In Progress", value: 1, icon: Loader2, tone: "blue" },
  { label: "Delivered", value: 10, icon: CheckCircle2, tone: "green" },
  { label: "Cancelled", value: 1, icon: XCircle, tone: "red" },
];

const recentOrders = [
  { name: "Spice Junction", amount: "₹340", date: "21 Sep 2026", status: "Delivered", emoji: "🥘" },
  { name: "Pizza Paradise", amount: "₹280", date: "19 Sep 2026", status: "Delivered", emoji: "🍕" },
  { name: "Burger Hub", amount: "₹220", date: "15 Sep 2026", status: "Delivered", emoji: "🍔" },
];

const CustomerDashboard = () => {
  const { user } = useAuth();
  const name = user?.name || "Guest";

  return (
    <main className="food-app-shell">
      <section className="restaurant-page">
        <div className="dash-hello">
          <div>
            <h2>Hello, {name}! 👋</h2>
            <p>Good food is always a good idea!</p>
          </div>
          <Link to="/menu" className="primary-btn">Order again</Link>
        </div>

        <div className="dash-stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div className={`dash-stat-card tone-${stat.tone}`} key={stat.label}>
                <div className="dash-stat-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{stat.value}</strong>
                  <p>{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="section-head">
          <div>
            <span className="eyebrow">History</span>
            <h2>Recent Orders</h2>
          </div>
          <Link to="/track-order" className="secondary-btn">View All</Link>
        </div>

        <div className="dash-orders-list card-panel">
          {recentOrders.map((order) => (
            <div className="dash-order-row" key={order.name + order.date}>
              <div className="food-badge">{order.emoji}</div>
              <div className="dash-order-info">
                <strong>{order.name}</strong>
                <span>{order.amount} • {order.date}</span>
              </div>
              <span className="status-tag delivered">{order.status}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default CustomerDashboard;
