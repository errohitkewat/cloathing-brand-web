import ProductModel from "../models/product.model.js";



// Get all published Products controller for user
export const getPublishedProducts = async (req, res) => { 
    try {
        const products = await ProductModel.find({ isActive: true });

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            products,
        })
    }
    catch (error) {
        return req.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message,
        })
    }
}