
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

require("dns").setServers(["8.8.8.8", "8.8.4.4"]);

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

const PORT = process.env.PORT || 5000;

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });
