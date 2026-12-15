
import { useEffect, useState } from "react";

function Inventory() {
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState("");
const [selectedProduct, setSelectedProduct] = useState(null);
const [stockType, setStockType] = useState("");
  useEffect(() => {
    fetch("https://vyankatesh-smart-irrigation-system.onrender.com/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const lowStock = products.filter(
    (product) => product.quantity <= product.minStock
  );

  const updateStock = async () => {
  if (!quantity || Number(quantity) <= 0) {
    alert("Enter valid quantity");
    return;
  }

  try {
    const response = await fetch(
      `https://vyankatesh-smart-irrigation-system.onrender.com/api/products/${selectedProduct}/stock`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: stockType,
          quantity: Number(quantity),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert("Stock updated successfully!");

    setQuantity("");
    setSelectedProduct(null);
    setStockType("");

    const updated = await fetch("`https://vyankatesh-smart-irrigation-system.onrender.com/api/products/${selectedProduct}/stock`");
    setProducts(await updated.json());

  } catch (error) {
    alert("Server connection failed");
  }
};
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Inventory Management
      </h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-100 p-5 rounded-lg">
          <h3>Total Products</h3>
          <h2 className="text-2xl font-bold">
            {products.length}
          </h2>
        </div>

        <div className="bg-red-100 p-5 rounded-lg">
          <h3>Low Stock Products</h3>
          <h2 className="text-2xl font-bold">
            {lowStock.length}
          </h2>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-3">
        Stock Details
      </h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">Product</th>
            <th className="p-3">Quantity</th>
            <th className="p-3">Unit</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <th>Actions</th>

        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="border">
              <td className="p-3">{product.name}</td>
              <td className="p-3">{product.quantity}</td>
              <td className="p-3">{product.unit}</td>
              <td className="p-3">
                {product.quantity <= product.minStock
                  ? "Low Stock"
                  : "In Stock"}
              </td>
              <td className="p-3">
  <button
    onClick={() => {
      setSelectedProduct(product._id);
      setStockType("in");
    }}
    className="bg-green-600 text-white px-3 py-1 rounded mr-2"
  >
    Stock In
  </button>

  <button
    onClick={() => {
      setSelectedProduct(product._id);
      setStockType("out");
    }}
    className="bg-red-600 text-white px-3 py-1 rounded"
  >
    Stock Out
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedProduct && (
  <div className="mt-6 p-4 border rounded-lg">
    <h2 className="text-lg font-bold mb-3">
      {stockType === "in" ? "Add Stock" : "Remove Stock"}
    </h2>

    <input
      type="number"
      min="1"
      placeholder="Enter Quantity"
      value={quantity}
      onChange={(e) => setQuantity(e.target.value)}
      className="border p-2 rounded mr-3"
    />

    <button
      onClick={updateStock}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Update Stock
    </button>
  </div>
)}
    </div>
  );
}

export default Inventory;
