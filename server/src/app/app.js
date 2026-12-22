import express from "express";
import authRoutes from "../routes/auth.routes.js";
import cookieParser from "cookie-parser";
import productRoutes from "../routes/product.user.routes.js";
import sellerProductRoutes from "../routes/product.seller.routes.js";
import cartRoutes from "../routes/cart.routes.js";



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

//public product apis
app.use("/api/products", productRoutes);

// seller product apis
app.use("/api/seller/products", sellerProductRoutes);

// cart apis
app.use("/api/cart", cartRoutes);



export default app;

