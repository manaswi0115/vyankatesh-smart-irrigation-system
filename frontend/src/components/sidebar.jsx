
import {
  LayoutDashboard,
  Package,
  Warehouse,
  Receipt,
  Users,
  ChartNoAxesCombined,
  Settings,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Products", icon: Package, path: "/products" },
    { name: "Inventory", icon: Warehouse, path: "/inventory" },
    { name: "Billing", icon: Receipt, path: "/billing" },
    { name: "Customers", icon: Users, path: "/customers" },
    { name: "Sales Reports", icon: ChartNoAxesCombined, path: "/reports" }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">V</div>
        <div>
          <h2>Vyankatesh</h2>
          <p>Smart Irrigation</p>
        </div>
      </div>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "menu-item active" : "menu-item"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="menu-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>

        <div className="menu-item">
          <LogOut size={20} />
          <span>Logout</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
