import express from "express";
// import AuthController from "../controllers/AuthController.js";
import UserService from "../services/UserService.js";

const userService = new UserService();
// const authController = new AuthController(userService);
const authRouter = express.Router();

authRouter.post(
  "/signup",
  validate(userSignupValidator),
  authController.signup
);
authRouter.post(
  "/login",
  validateUser(userLoginValidator),
  authController.login
);
authRouter.post("/verify", authController.verify);
authRouter.post("/forgot-password", authController.resetPassword);
authRouter.post("/send-otp", authController.sendOtp);

export default authRouter;
