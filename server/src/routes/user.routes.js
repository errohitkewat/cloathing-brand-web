import { Router } from "express";
import { authenticateUser } from "../middleware/authenticateUser.js";
import { updateAddressValidator, updateUserProfileValidator } from "../validators/user.validators.js";
import { validateRequest } from "../middleware/validate.js";
import { updateAddress, updateAvatar, updateUserProfile } from "../controllers/user.controllers.js";
import { upload } from "../middleware/upload.js";


const router = Router();


/* 
  method - PATCH
  route - /api/user/address
  description - Updates and add the address of the user 
  access - logged in user/seller
  req.body - { street, city, state, pincode } 
*/
router.patch("/address", authenticateUser, updateAddressValidator, validateRequest, updateAddress);



/* 
  method - PATCH
  route - /api/user/profile
  description - This api will be used to update the name and phone of a user
  access - logged in user/seller
  req.body - name, phone
*/
router.patch("/profile", authenticateUser, updateUserProfileValidator, validateRequest, updateUserProfile)




/* 
  method - PATCH
  route - /api/user/avatar
  description - this api will be used to update or add avatar image of a user
  access - logged in user/seller
*/
router.patch("/avatar", authenticateUser, upload.single("avatar"), updateAvatar);


export default router;