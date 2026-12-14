
import { Search, Bell, UserCircle } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome to Vyankatesh Smart Irrigation</p>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <Bell size={22} />

        <div className="profile">
          <UserCircle size={32} />
          <div>
            <h4>Admin</h4>
            <p>Shop Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
