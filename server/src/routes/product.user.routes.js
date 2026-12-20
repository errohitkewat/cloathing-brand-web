import { Router } from "express";
import {
    getAllProducts
} from "../controllers/product.controllers.js";


const router = Router();


/*
  method -> GET
  route -> /api/products/ 
  access -> user
  description -> Returns all the Active products 
 */
router.get("/", getAllProducts);



export default router;
