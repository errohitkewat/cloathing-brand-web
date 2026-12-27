import { Router } from "express";
import { getPublishedProducts, getSinglePublishedProduct } from "../controllers/user.product.controllers.js";



const router = Router();


/*
  method -> GET
  route -> /api/products/ 
  access -> user
  description -> Returns all the Active products 
 */
router.get("/", getPublishedProducts);



/* 
  method - GET
  route - /api/products/:id
  access - user
  description - Find a product by product id and returns the product in response to user
*/
router.get("/:id", getSinglePublishedProduct);



export default router;
