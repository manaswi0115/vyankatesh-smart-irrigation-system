
import { useState } from "react";
import {
  ChartNoAxesCombined,
  IndianRupee,
  ShoppingCart,
  Users
} from "lucide-react";

const Reports = () => {
  const [sales, setSales] = useState([
    { id: 1, customer: "Rahul", product: "Drip Pipe", amount: 2500 },
    { id: 2, customer: "Amit", product: "Sprinkler", amount: 1800 },
    { id: 3, customer: "Sneha", product: "PVC Pipe", amount: 3200 }
  ]);

  const totalSales = sales.reduce((sum, item) => sum + item.amount, 0);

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
          <h2>{new Set(sales.map(item => item.customer)).size}</h2>
        </div>
      </div>

      <div className="content-card" style={{ marginTop: 25 }}>
        <h3>
          <ChartNoAxesCombined size={20} /> Sales Details
        </h3>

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
              <tr key={item.id}>
                <td>{item.customer}</td>
                <td>{item.product}</td>
                <td>₹{item.amount.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;