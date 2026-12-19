import express from "express";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorMiddleware.js";
import productRoutes from "./routes/productRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import emailRoutes from "./routes/emailRoutes.js";
import { cryptoWebHook } from "./controllers/paymentController.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);


app.use(express.json());
app.use(logger);

// Crypto webhook
app.post(
  "/api/payments/crypto/webhook",
  express.raw({ type: "application/json" }),
  cryptoWebHook,
);
// Routes
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/inquiries", emailRoutes);

// Error handler
app.use(errorHandler);

export default app;
