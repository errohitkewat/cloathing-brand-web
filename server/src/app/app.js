import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "../routes/auth.routes.js";
import productRoutes from "../routes/user.product.routes.js";
import sellerProductRoutes from "../routes/seller.product.routes.js";
import cartRoutes from "../routes/cart.routes.js";
import userRoutes from "../routes/user.routes.js";


const app = express()
app.use(express.json());
app.use(cookieParser());



// Health Check of server API 
app.get("/api/health", (req, res) => { 
    res.json({
        success: true,
        message: "Server ir running."
    })
})



// auth apis
app.use("/api/auth", authRoutes);

// User apis
app.use("/api/user", userRoutes);

//public product apis
app.use("/api/products", productRoutes);

// seller product apis
app.use("/api/seller/products", sellerProductRoutes);

// cart apis
app.use("/api/cart", cartRoutes);



export default app;

