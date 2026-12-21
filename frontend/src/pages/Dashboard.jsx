
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  AlertTriangle
} from "lucide-react";

const API_URL = "https://vyankatesh-smart-irrigation-system.onrender.com/api";

const Dashboard = () => {
  const [alerts, setAlerts] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productResponse, salesResponse, alertResponse] =
          await Promise.all([
            axios.get(`${API_URL}/products`),
            axios.get(`${API_URL}/sales`),
            axios.get(`${API_URL}/stock-alerts`)
          ]);

        setProducts(
          Array.isArray(productResponse.data)
            ? productResponse.data
            : productResponse.data.products || []
        );

        setSales(salesResponse.data.sales || []);
        setAlerts(alertResponse.data.alerts || []);
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const today = new Date().toLocaleDateString("en-CA");

  const todaySales = sales
    .filter(item =>
      new Date(item.createdAt).toLocaleDateString("en-CA") === today
    )
    .reduce((sum, item) => sum + (item.totalAmount || 0), 0);

  const totalCustomers = new Set(
    sales.map(item => item.customer?.trim().toLowerCase())
      .filter(Boolean)
  ).size;

  const stats = [
    { title: "Total Products", value: products.length, icon: Package },
    {
      title: "Today's Sales",
      value: `₹${todaySales.toLocaleString("en-IN")}`,
      icon: IndianRupee
    },
    { title: "Total Customers", value: totalCustomers, icon: Users },
    { title: "Total Orders", value: sales.length, icon: ShoppingCart }
  ];

  const recentSales = [...sales]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Welcome Back, Admin!</h2>
        <p>Here is your shop's business overview.</p>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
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

              {recentSales.length === 0 ? (
                <p>No transactions available yet.</p>
              ) : (
                recentSales.map(item => (
                  <div key={item._id} className="alert-message">
                    <ShoppingCart size={20} />
                    <div>
                      <strong>{item.customer}</strong>
                      <p>
                        {item.items?.map(product => product.productName).join(", ")}
                      </p>
                      <p>
                        ₹{(item.totalAmount || 0).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="content-card">
              <h3>Low Stock Alerts ({alerts.length})</h3>

              {alerts.length === 0 ? (
                <p>No low stock products available.</p>
              ) : (
                alerts.map(item => (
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
        </>
      )}
    </div>
  );
};

export default Dashboard;
