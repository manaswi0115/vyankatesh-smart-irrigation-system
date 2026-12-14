
import { useState } from "react";
import { Users, Plus, Trash2, Search } from "lucide-react";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [search, setSearch] = useState("");

  const addCustomer = () => {
    if (!name.trim() || !mobile.trim()) {
      alert("Please enter customer name and mobile number");
      return;
    }

    setCustomers([
      ...customers,
      {
        id: Date.now(),
        name,
        mobile,
        address
      }
    ]);

    setName("");
    setMobile("");
    setAddress("");
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter(c => c.id !== id));
  };

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.mobile.includes(search)
  );

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Customer Management</h2>
        <p>Manage your shop customers.</p>
      </div>

      <div className="content-card">
        <h3>Add New Customer</h3>

        <input
          placeholder="Customer Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Mobile Number"
          value={mobile}
          onChange={e => setMobile(e.target.value)}
        />

        <input
          placeholder="Address"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />

        <button onClick={addCustomer}>
          <Plus size={16} /> Add Customer
        </button>
      </div>

      <div className="content-card" style={{ marginTop: 20 }}>
        <h3>
          <Users size={20} /> Customer List ({customers.length})
        </h3>

        <input
          placeholder="Search by name or mobile..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <table width="100%" cellPadding="12">
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.mobile}</td>
                <td>{c.address}</td>
                <td>
                  <button onClick={() => deleteCustomer(c.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <p>No customers found.</p>
        )}
      </div>
    </div>
  );
};

export default Customers;
