
import { useState, useEffect } from "react";
import {
  ChartNoAxesCombined,
  IndianRupee,
  ShoppingCart,
  Users
} from "lucide-react";

const API_URL = "https://vyankatesh-smart-irrigation-system.onrender.com/api/sales";

const Reports = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch sales data");
        }

        const data = await response.json();
        setSales(data.sales || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, []);

  const totalSales = sales.reduce(
    (sum, item) => sum + (item.totalAmount || 0),
    0
  );

  const totalCustomers = new Set(
    sales.map(item => item.customer?.trim().toLowerCase())
  ).size;

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Sales Reports</h2>
        <p>View your shop sales and business performance.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <IndianRupee size={25} />
          <p>Total Sales</p>
          <h2>₹{totalSales.toLocaleString("en-IN")}</h2>
        </div>

        <div className="stat-card">
          <ShoppingCart size={25} />
          <p>Total Orders</p>
          <h2>{sales.length}</h2>
        </div>

        <div className="stat-card">
          <Users size={25} />
          <p>Total Customers</p>
          <h2>{totalCustomers}</h2>
        </div>
      </div>

      <div className="content-card" style={{ marginTop: 25 }}>
        <h3>
          <ChartNoAxesCombined size={20} /> Sales Details
        </h3>

        {loading ? (
          <p>Loading sales...</p>
        ) : error ? (
          <p>{error}</p>
        ) : sales.length === 0 ? (
          <p>No sales available yet.</p>
        ) : (
          <table width="100%" cellPadding="12">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {sales.map(item => (
                <tr key={item._id}>
                  <td>{item.customer}</td>
                  <td>
                    {item.items
                      ?.map(product => product.productName)
                      .join(", ")}
                  </td>
                  <td>
                    ₹{(item.totalAmount || 0).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Reports;
