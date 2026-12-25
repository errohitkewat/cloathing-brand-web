import { Router } from "express";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { validateSeller } from "../middleware/ValidateSeller.js";
import parseProductData from "../middleware/parseProductData.js";
import { createProductValidator, publishProductValidator, unpublishProductValidator } from "../validators/product.validators.js";
import { validateRequest } from "../middleware/validate.js";
import {
    createProductController,
    getAllProducts,
    publishProduct,
    unpublishProduct,
} from "../controllers/seller.product.controllers.js";
import { upload } from "../middleware/upload.js";



const router = Router();


/* 
  method => POST
  router => /api/seller/products
  access => seller only
  req.body => {
    "title": "Premium Oversized Cotton T-Shirt",
    "description": "Premium quality oversized cotton t-shirt with a comfortable fit. Perfect for everyday casual wear.",
    "images": ["https://example.com/product-1.jpg", "https://example.com/product-2.jpg"],
    "category": "675a12345678901234567890",
    "price": {"amount": 999, "currency": "INR"},
    "variants": [{"color": "Black", "sizes": [{"size": "S", "stock": 10}, {"size": "M", "stock": 20}, {"size": "L", "stock": 15}], "images": ["https://example.com/black-front.jpg", "https://example.com/black-back.jpg"]}, {"color": "White","sizes": [{"size": "S", "stock": 5}, {"size": "M", "stock": 12}], "images": ["https://example.com/white-front.jpg", "https://example.com/white-back.jpg"]}],
    "material": "100% Cotton",
    "gender": "men",
    "isFeatured": true
  }
*/
router.post(
    "/",
    authenticateUser,
    validateSeller,
    upload.any(),
    parseProductData,
    createProductValidator,
    validateRequest,
    createProductController
);




/* 
  method - GET
  route -  /api/seller/products/
  description - get all products including unpublished or published all
  access - seller
*/
router.get(
    "/",
    authenticateUser,
    validateSeller,
    getAllProducts
);




/* 
  method - PATCH
  route - /api/seller/products/publish/:id
  description - Publish a product by its id
  access - seller
*/
router.patch(
    "/publish/:id",
    authenticateUser,
    validateSeller,
    publishProductValidator,
    validateRequest,
    publishProduct
);





/* 
  method - PATCH
  route - /api/seller/products/unpublish/:id
  description - Unpublish a product by its id
  access - seller
*/
router.patch(
    "/unpublish/:id",
    authenticateUser,
    validateSeller,
    unpublishProductValidator,
    validateRequest,
    unpublishProduct
);








export default router;


