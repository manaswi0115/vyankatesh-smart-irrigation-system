
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/stock-alerts", require("./routes/stockAlertRoutes"));
app.use("/api/sales", require("./routes/saleRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send("Vyankatesh Smart Irrigation Backend is Running!");
});

module.exports = app;

