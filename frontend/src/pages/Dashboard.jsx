
import {
  Package,
  ShoppingCart,
  Users,
  IndianRupee,
  AlertTriangle
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Products",
      value: "0",
      icon: Package
    },
    {
      title: "Today's Sales",
      value: "₹0",
      icon: IndianRupee
    },
    {
      title: "Total Customers",
      value: "0",
      icon: Users
    },
    {
      title: "Total Orders",
      value: "0",
      icon: ShoppingCart
    }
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
          <h3>Low Stock Alerts</h3>
          <div className="alert-message">
            <AlertTriangle size={20} />
            <p>No stock data available.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
