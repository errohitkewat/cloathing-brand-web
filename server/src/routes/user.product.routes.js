import { Router } from "express";
import { getPublishedProducts } from "../controllers/user.product.controllers.js";



const router = Router();


/*
  method -> GET
  route -> /api/products/ 
  access -> user
  description -> Returns all the Active products 
 */
router.get("/", getPublishedProducts);



export default router;
