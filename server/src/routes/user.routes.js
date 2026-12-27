import { Router } from "express";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { updateAddressValidator, updateUserProfileValidator } from "../validators/user.validators.js";
import { validateRequest } from "../middleware/validate.js";
import { updateAddress, updateUserProfile } from "../controllers/user.controllers.js";


const router = Router();


/* 
  method - PATCH
  route - /api/user/address
  description - Updates and add the address of the user 
  req.body - { street, city, state, pincode } 
*/
router.patch("/address", authenticateUser, updateAddressValidator, validateRequest, updateAddress);



/* 
  method - PATCH
  route - /api/user/profile
  description - This api will be used to update the name and phone of a user
  access - user
  req.body - name, phone
*/
router.patch("/profile", authenticateUser, updateUserProfileValidator, validateRequest, updateUserProfile)



export default router;