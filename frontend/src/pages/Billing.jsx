
import { useEffect, useState } from "react";
import { Receipt, Plus, Trash2 } from "lucide-react";

const API_URL = "https://vyankatesh-smart-irrigation-system.onrender.com/api";

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [customer, setCustomer] = useState("");
  const [mobile, setMobile] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [items, setItems] = useState([
    { id: 1, product: "", quantity: 1, price: 0, unit: "Piece" }
  ]);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        product: "",
        quantity: 1,
        price: 0,
        unit: "Piece"
      }
    ]);
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const total = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const saveAndPrintBill = async () => {
    if (!customer.trim()) {
      setMessage("Please enter customer name.");
      return;
    }

    if (items.length === 0 || items.some(item =>
      !item.product ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0 ||
      !Number.isFinite(item.price) ||
      item.price < 0
    )) {
      setMessage("Please enter valid product details.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/sales`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customer: customer.trim(),
          mobile,
          items: items.map(item => ({
            product: item.product,
            quantity: item.quantity,
            price: item.price
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save bill.");
      }

      setMessage("Bill saved successfully! Printing...");
      window.print();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Billing Management</h2>
        <p>Create customer bills for irrigation products.</p>
      </div>

      <div className="content-card">
        <h3>Customer Details</h3>

        <input
          placeholder="Customer Name"
          value={customer}
          onChange={e => setCustomer(e.target.value)}
        />

        <input
          placeholder="Mobile Number"
          value={mobile}
          onChange={e => setMobile(e.target.value)}
        />

        <h3 style={{ marginTop: 25 }}>Product Details</h3>

        {items.map(item => (
          <div key={item.id} style={{
            display: "flex",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 15
          }}>
            <select
              value={item.product}
              onChange={e => {
                const selected = products.find(
                  p => p._id === e.target.value
                );

                setItems(items.map(i =>
                  i.id === item.id
                    ? {
                        ...i,
                        product: selected?._id || "",
                        price: selected?.price || 0,
                        unit: selected?.unit || "Piece"
                      }
                    : i
                ));
              }}
            >
              <option value="">Select Product</option>

              {products.map(p => (
                <option key={p._id} value={p._id}>
                  {p.name} (Stock: {p.quantity} {p.unit})
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={e =>
                updateItem(item.id, "quantity", Number(e.target.value))
              }
            />

            <select
              value={item.unit}
              onChange={e =>
                updateItem(item.id, "unit", e.target.value)
              }
            >
              {["Meter", "Piece", "Roll", "Kg", "Box"].map(unit => (
                <option key={unit}>{unit}</option>
              ))}
            </select>

            <input
              type="number"
              min="0"
              placeholder="Price"
              value={item.price}
              onChange={e =>
                updateItem(item.id, "price", Number(e.target.value))
              }
            />

            <button onClick={() => removeItem(item.id)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        <button onClick={addItem}>
          <Plus size={16} /> Add Product
        </button>

        <div style={{ marginTop: 25 }}>
          <h2>Total Amount: ₹{total.toFixed(2)}</h2>
        </div>

        {message && (
          <p style={{ marginTop: 15 }}>
            {message}
          </p>
        )}

        <button
          style={{ marginTop: 15 }}
          onClick={saveAndPrintBill}
          disabled={saving}
        >
          <Receipt size={16} />
          {saving ? "Saving..." : "Save & Print Bill"}
        </button>
      </div>
    </div>
  );
};

export default Billing;

