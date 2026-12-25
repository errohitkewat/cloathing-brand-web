import { Router } from "express";
import { getMe, loginUser, logoutUser, refreshTokens, registerUser } from "../controllers/auth.controllers.js";
import { validateRequest } from "../middleware/validate.js";
import { loginValidator, registerValidator } from "../validators/auth.validators.js";
import { authenticateUser } from "../middleware/authenticateUser.js";

const router = Router();


/*
  method - POST 
  route - - /api/auth/register(User can register using this api)
  @params - Express req
  @params - req.body = { name, email, phone, password }
  @response - res.status = 201 if successful
*/
router.post("/register", registerValidator, validateRequest, registerUser);


/* 
  method - Post 
  route - - /api/auth/login (User can login using this api)
  @params - express req
  @params - req.body = { email, password } 
  @params - req.headers = accessToken 
  @response - res.status = 200 if successful
*/
router.post("/login", loginValidator, validateRequest, loginUser);


/* 
  method - Get 
  route - /api/auth/refresh (User can refresh the tokens)
  @response - res.status = 200 if successful 
*/
router.post("/refresh", refreshTokens);


/* 
  method - GET 
  route - /api/auth/me
  description - user can get hir own detail
*/
router.get("/me", authenticateUser, getMe);


/* 
  method - POST 
  route - - /api/auth/logout
  description - User can logout 
*/
router.post("/logout", logoutUser);



export default router;


