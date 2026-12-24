import { createHash } from "node:crypto";
import { deleteImage, uploadImage } from "../../services/storage.service.js";
import ProductModel from "../models/product.model.js";


const pick = ({ url, fileId }) => ({ url, fileId });


// Create Product Controller - seller api
export const createProductController = async (req, res, next) => {
    let uploaded = [];

    try {
        const data = req.productData;
        const cache = new Map();

        uploaded = await Promise.all(
            (req.productFiles ?? []).map(async (file) => {
                const hash = createHash("md5").update(file.buffer).digest("hex");

                if (!cache.has(hash)) cache.set(hash, uploadImage(file));

                return { field: file.fieldname, ...(await cache.get(hash)) };
            })
        );

        const imagesOf = (field) => uploaded.filter((img) => img.field === field).map(pick);

        const product = await ProductModel.create({
            title: data.title,
            description: data.description,
            images: imagesOf("images"),
            price: data.price,
            category: data.category || undefined,
            material: data.material,
            gender: data.gender,
            isFeatured: data.isFeatured,
            variants: data.variants.map((variant, i) => ({
                ...variant,
                images: imagesOf(`variants[${i}][images]`),
            })),
            seller: req.user.id,
        });

        return res.status(201).json({
            message: "Product created successfully",
            success: true,
            product,
        });
    } catch (error) {
        // duplicate images ka fileId same hota hai, isliye Set se ek baar hi delete
        const ids = new Set(uploaded.map((img) => img.fileId));
        await Promise.allSettled([...ids].map(deleteImage));

        next(error);
    }
}; 


// Get all published or unpublished products controller for seller
export const getAllProducts = async (req, res) => { 
    try {
        const products = await ProductModel.find();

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


// Get all Products controller for user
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



// publish product controller - seller api
export const publishProduct = async (req, res) => { 
    try {
        const id = req.params.id; 

        const product = await ProductModel.findById(id);

        if (!product) { 
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

        await ProductModel.findByIdAndUpdate(id, {
            isActive: true,
        });

        return res.status(200).json({
            success: true,
            message: "Product published successfully",
        })
    }
    catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}



// Unpublish product controller - seller api
export const unpublishProduct = async (req, res) => { 
    try {
        const id = req.params.id; 

        const product = await ProductModel.findById(id);

        if (!product) { 
            return res.status(404).json({
                success: false,
                message: "Product not found",
            })
        }

        await ProductModel.findByIdAndUpdate(id, {
            isActive: false,
        });

        return res.status(200).json({
            success: true,
            message: "Product unpublished successfully",
        })
    }
    catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}