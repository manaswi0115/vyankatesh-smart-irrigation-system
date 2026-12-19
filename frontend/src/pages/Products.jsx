
import { useState, useEffect } from "react";
import axios from "axios";
import { Plus, Search, Trash2 } from "lucide-react";

const API_URL = "https://vyankatesh-smart-irrigation-system.onrender.com/api/products";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    unit: "Piece"
  });

  // MongoDB madhun products load karne
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_URL);
        setProducts(response.data);
      } catch (error) {
        setError("Products load hot nahi ahet. Backend check kara.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // MongoDB madhye new product save karne
  const addProduct = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const newProduct = {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        quantity: Number(form.stock),
        unit: form.unit,
        minStock: 10
      };

      const response = await axios.post(API_URL, newProduct);

      setProducts((prev) => [response.data, ...prev]);

      setForm({
        name: "",
        category: "",
        price: "",
        stock: "",
        unit: "Piece"
      });

      setShowForm(false);
      alert("Product successfully saved!");
    } catch (error) {
      setError(error.response?.data?.message || "Product save zala nahi.");
    }
  };


const deleteProduct = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) return;

  try {
    await axios.delete(`${API_URL}/${id}`);

    setProducts((prev) =>
      prev.filter((p) => p._id !== id)
    );

    alert("Product deleted successfully!");
  } catch (error) {
    alert("Product delete failed!");
  }
};


  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-content">
      <div className="welcome-section">
        <h2>Products Management</h2>
        <p>Manage your irrigation shop products.</p>
      </div>

      <div style={{ margin: "25px 0", display: "flex", gap: "15px" }}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            flex: 1,
            borderRadius: "8px",
            border: "1px solid #ddd"
          }}
        />

        <button onClick={() => setShowForm(!showForm)}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
      )}

      {showForm && (
        <form onSubmit={addProduct} className="content-card">
          <h3>Add New Product</h3>

          <input
            required
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            required
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            required
            type="number"
            min="0"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <input
            required
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />

          <select
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
          >
            <option>Piece</option>
            <option>Meter</option>
            <option>Roll</option>
            <option>Kg</option>
            <option>Box</option>
          </select>

          <button type="submit">Save Product</button>
        </form>
      )}

      <div
        className="content-card"
        style={{ marginTop: "20px", overflowX: "auto" }}
      >
        <h3>Product List</h3>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <table width="100%" cellPadding="12">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Unit</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>₹{p.price}</td>
                  <td>{p.quantity}</td>
                  <td>{p.unit}</td>
                  <td>
                    <button onClick={() => deleteProduct(p._id)}>
  <Trash2 size={17} />
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && filteredProducts.length === 0 && (
          <p style={{ padding: "20px" }}>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;

