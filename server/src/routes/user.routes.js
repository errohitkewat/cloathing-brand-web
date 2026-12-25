import { Router } from "express";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { updateAddressValidator } from "../validators/user.validators.js";
import { validateRequest } from "../middleware/validate.js";
import { updateAddress } from "../controllers/user.controllers.js";


const router = Router();


/* 
  method - PATCH
  route - /api/user/address
  description - Updates and add the address of the user 
  req.body - { street, city, state, pincode } 
*/
router.patch("/address", authenticateUser, updateAddressValidator, validateRequest, updateAddress);



export default router;