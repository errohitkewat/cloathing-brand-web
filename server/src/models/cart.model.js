import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },

    variantId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },

    size: {
        type: String,
        enum: ["XS", "S", "M", "L", "XL", "XXL"],
        required: true,
    },

    quantity: {
        type: Number,
        required: true,
        default: 1,
        min: [1, "Quantity must be at least 1"],
    },
})

const cartSchema = new mongoose.Schema({
    products: {
        type: [cartItemSchema],
        default: [],
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true,
    }
}, { timestamps: true });


const CartModel = mongoose.model("cart", cartSchema);


export default CartModel;