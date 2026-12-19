
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  AlertTriangle
} from "lucide-react";

const API_URL = "https://vyankatesh-smart-irrigation-system.onrender.com/api/stock-alerts";

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStockAlerts = async () => {
      try {
        const response = await axios.get(API_URL);
        setAlerts(response.data.alerts || []);
      } catch (error) {
        console.error("Stock Alert Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStockAlerts();
  }, []);

  const stats = [
    { title: "Total Products", value: "0", icon: Package },
    { title: "Today's Sales", value: "₹0", icon: IndianRupee },
    { title: "Total Customers", value: "0", icon: Users },
    { title: "Total Orders", value: "0", icon: ShoppingCart }
  ];

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Welcome Back, Admin!</h2>
        <p>Here is your shop's business overview.</p>
      </div>

      <div className="stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-icon">
                <Icon size={25} />
              </div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="bottom-grid">
        <div className="content-card">
          <h3>Recent Transactions</h3>
          <p>No transactions available yet.</p>
        </div>

        <div className="content-card">
          <h3>Low Stock Alerts ({alerts.length})</h3>

          {loading ? (
            <p>Loading stock alerts...</p>
          ) : alerts.length === 0 ? (
            <p>No low stock products available.</p>
          ) : (
            alerts.map((item) => (
              <div className="alert-message" key={item.productId}>
                <AlertTriangle size={20} color="red" />
                <div>
                  <strong>{item.name}</strong>
                  <p>Current Stock: {item.currentStock} {item.unit}</p>
                  <p>Minimum Stock: {item.minimumStock} {item.unit}</p>
                  <p>{item.suggestion}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

