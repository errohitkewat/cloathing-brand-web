import CartModel from "../models/cart.model.js";
import ProductModel from "../models/product.model.js";

// Add to cart API Controller
export const addToCart = async (req, res) => {
    try {
        const { productId, variantId, size, quantity } = req.body;
        const { id } = req.user;

        const product = await ProductModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        if (!product.isActive) {
            return res.status(400).json({
                success: false,
                message: "This product is currently unavailable",
            });
        }

        const selectedVariant = product.variants.id(variantId);

        if (!selectedVariant) {
            return res.status(404).json({
                success: false,
                message: "Selected variant not found",
            });
        }

        const selectedSize = selectedVariant.sizes.find(
            item => item.size === size
        );

        if (!selectedSize) {
            return res.status(404).json({
                success: false,
                message: "Selected size not found",
            });
        }

        // Check existing cart
        let cart = await CartModel.findOne({ user: id });

        if (!cart) {
            cart = await CartModel.create({
                user: id,
                products: [{
                    productId,
                    variantId,
                    size,
                    quantity,
                }],
            });

            return res.status(200).json({
                success: true,
                message: "Product added to cart successfully",
                cart,
            });
        }

        // Check existing product in cart
        const existingItem = cart.products.find(
            item =>
                item.productId.toString() === productId &&
                item.variantId.toString() === variantId &&
                item.size === size
        );

        const totalQuantity = existingItem ? existingItem.quantity + quantity : quantity;

        if (totalQuantity > selectedSize.stock) {
            return res.status(400).json({
                success: false,
                message: `Only ${selectedSize.stock} items available in stock`,
            });
        }

        let updatedCart;

        if (existingItem) {
            // Increment existing product quantity
            updatedCart = await CartModel.findOneAndUpdate(
                {
                    user: id,
                    products: {
                        $elemMatch: {
                            productId,
                            variantId,
                            size,
                        },
                    },
                },
                {
                    $inc: {
                        "products.$.quantity": quantity,
                    },
                },
                {
                    returnDocument: "after",
                    runValidators: true,
                }
            );
        } else {
            // Push new product into cart
            updatedCart = await CartModel.findOneAndUpdate(
                { user: id },
                {
                    $push: {
                        products: {
                            productId,
                            variantId,
                            size,
                            quantity,
                        },
                    },
                },
                {
                    returnDocument: "after",
                    runValidators: true,
                }
            );
        }

        return res.status(200).json({
            success: true,
            message: existingItem ? "Cart quantity updated successfully" : "Product added to cart successfully",
            cart: updatedCart,
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};




// Get Cart Api Controller
export const getCart = async (req, res) => { 
    try {
        const { id } = req.user;

        const cart = await CartModel.findOne({ user: id }) ?? await CartModel.create({ user: id });

        return res.status(200).json({
            success: true,
            message: "Cart retrieved successfully",
            cart,
        })
    }
    catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}




export const updateCatItemQuantity = async (req, res) => { 
    try {
        const { quantity } = req.body;
        const itemId = req.params.itemId;
        const { id } = req.user

        const cart = await CartModel.findOne({ user: id });
        const item = cart?.products.id(itemId);

        if (!item) { 
            return req.status(404).json({
                success: false,
                message: "Item not found in cart",
            })
        }

        const product = await ProductModel.findById(item.productId);
        const variant = product?.variants.id(item.variantId);
        const stock = variant?.sizes.find(s => s.size === item.size)?.stock;

        if (stock === undefined) { 
            return res.status(404).json({
                success: false,
                message: "Product is no longer available",
            })
        }

        if (quantity > stock) { 
            return res.status(400).json({
                success: false,
                message: stock === 0 ? "Out of stock" : `Only ${stock} left in stock`,
            })
        }

        const updatedCart = await CartModel.findOneAndUpdate(
            {
                user: id, "products._id": itemId
            },
            {
                $set: {
                    "products.$.quantity": quantity,
                }
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );

        if (!updatedCart) { 
            return res.status(404).json({
                success: false,
                message: "Item not found in cart",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Cart updated",
            cart: updatedCart,
        })
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}




export const deleteCartItem = async (req, res) => { 
    try {
        const itemId = req.params.itemId;
        const { id } = req.user;

        const cart = await CartModel.findOneAndUpdate(
            { user: id, "products._id": itemId },
            { $pull: { products: { _id: itemId } } },
            { returnDocument: "after", runValidators: true }
        )

        if (!cart) { 
            return res.status(404).json({
                success: false,
                message: "Item not found in cart",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Items removed from cart",
            cart,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}