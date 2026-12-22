import CartModel from "../models/cart.model.js";
import ProductModel from "../models/product.model.js";


// Add to cart api
export const addToCart = async (req, res) => { 
    try {
        const { productId, variantId, size, quantity } = req.body;
        const { id, role } = req.user;

        const product = await ProductModel.findById(productId);

        if (!product) { 
            return res.status(404).json({
                success: false,
                message: "Product nto found",
            })
        }

        if (!product.isActive) { 
            return res.status(400).json({
                success: false,
                message: "This product is currently unavailable",
            })
        }

        const selectedVariant = product.variants.id(variantId);

        if (!selectedVariant) { 
            return res.status(404).json({
                success: false,
                message: "Selected variant not found",
            })
        }

        const selectedSize = selectedVariant.sizes.find(item => item.size === size);

        if (!selectedSize) { 
            return res.status(404).json({
                success: false,
                message: "Selected size not found",
            })
        }

        let cart = await CartModel.findOne({ user: id });

        const existingItem = cart?.products.find(item => item.productId.toString() === productId && item.variantId.toString() === variantId && item.size === size);

        const totalQuantity = existingItem ? existingItem.quantity + quantity : quantity;

        if (totalQuantity > selectedSize.stock) { 
            return res.status(400).json({
                success: false,
                message: `Only ${selectedSize.stock} items available in stock`,
            })
        }


        if (!cart) { 
            cart = new CartModel({
                user: id,
                products: [],
            });
        }

        if (existingItem) {
            existingItem.quantity = totalQuantity;
        } else { 
            cart.products.push({
                productId,
                variantId,
                size,
                quantity,
            });
        }

        await cart.save();


        res.status(200).json({
            success: true,
            message: existingItem ? "Cart quantity updated successfully" : "Product added to cart successfully",
            cart,
        })
    }
    catch (error) {
        console.log(error.message);

        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}