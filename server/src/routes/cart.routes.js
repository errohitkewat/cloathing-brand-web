import { Router } from "express";
import { cartItemValidator } from "../validators/cart.validators.js";
import { validateRequest } from "../middleware/validate.js";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { addToCart } from "../controllers/cart.controllers.js";

const router = Router();

/* 
  method - POST
  route - /api/cart/add
  access - protected ( Only loggedIn user can access this api )
  req.body - { productId, variantId, size, quantity }
  req.headers - { userId, role }
*/
router.post("/add", authenticateUser, cartItemValidator, validateRequest, addToCart);


export default router;