import { Router } from "express";
import { cartItemValidator, deleteCartItemValidator, updateCartItemValidator } from "../validators/cart.validators.js";
import { validateRequest } from "../middleware/validate.js";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { addToCart, deleteCartItem, getCart, updateCatItemQuantity } from "../controllers/cart.controllers.js";

const router = Router();

/* 
  method - POST
  route - /api/cart/add
  access - protected ( Only loggedIn user can access this api )
  req.body - { productId, variantId, size, quantity }
  req.headers - accessToken
*/
router.post("/add", authenticateUser, cartItemValidator, validateRequest, addToCart);



/* 
  method - GET
  route - /api/cart/
  access - protected { only loggedIn user can access his cart }
  req.headers - accessToken
*/
router.get("/", authenticateUser, getCart);



/* 
  method - PATCH
  route - /api/cart/item/:itemId
  access - protected { only loggedIn user can access his cart }
  req.params - cart item id
  description - this api will be used to update quantity of cart item.
*/
router.patch("/items/:itemId", authenticateUser, updateCartItemValidator, validateRequest, updateCatItemQuantity);




router.delete("/items/:itemId", authenticateUser, deleteCartItemValidator, validateRequest, deleteCartItem);


export default router;