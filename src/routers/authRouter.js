import express from "express";
import AuthController from "../controllers/AuthController.js";
import UserService from "../services/UserService.js";
import validate from "../middlewares/validate.js";
import {
  userLoginValidator,
  userSignupValidator,
} from "../validators/userValidator.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const userService = new UserService();
const authController = new AuthController(userService);
const authRouter = express.Router();

authRouter.post(
  "/signup",
  validate(userSignupValidator),
  authController.signup
);
authRouter.post("/login", validate(userLoginValidator), authController.login);
authRouter.post("/verify", authController.verify);
authRouter.post("/forgot-password", authController.resetPassword);
authRouter.post("/send-otp", authController.sendOtp);
authRouter.get("/refresh-token", isAuthenticated, authController.refreshToken);
authRouter.get('/:id', authController.getUserDetailsById);

export default authRouter;
