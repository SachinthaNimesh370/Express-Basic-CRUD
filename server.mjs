import express from "express";
import bodyParser from "body-parser";
import { connectDB, sequelize } from "./src/db.mjs";
import userRoutes from "./src/routes/userRoutes.mjs";
import productRoutes from "./src/routes/productRoutes.mjs"


const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/products", productRoutes);

// Sync DB and Start Server
const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync(); // Auto-create tables if not exists
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
  } catch (error) {
    console.error("Error starting server:", error.message);
  }
};

startServer();
