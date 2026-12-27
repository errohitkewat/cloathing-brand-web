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





// Get a single published product by product id 
export const getSinglePublishedProduct = async (req, res) => { 
    try {
        const { id } = req.params;

        const product = await ProductModel.findById(id);

        if (!product) { 
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Product fetched successfully",
            product,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

