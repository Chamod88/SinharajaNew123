// routes/authRoutes.js
import express from "express";
import {
  registerAdmin,
  login,
  logout,
  getMe,
  updateProfile,
  updatePassword,
  forgotPassword,
  resetPassword,
  validateResetToken,
} from "../controllers/authControllers.js";
import { protect, authorize } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rateLimiter.js";
import validateRequest from "../middleware/validateRequest.js";
import {
  loginSchema,
  registerSchema,
  updateProfileSchema,
  updatePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validations/authSchema.js";

const router = express.Router();

// Public routes
router.post("/login", authLimiter, validateRequest(loginSchema), login);
router.post("/forgotpassword", authLimiter, validateRequest(forgotPasswordSchema), forgotPassword);
router.put("/resetpassword/:resettoken", authLimiter, validateRequest(resetPasswordSchema), resetPassword);
router.get("/validateresettoken/:resettoken", validateResetToken);

// Protected routes
router.use(protect);
router.get("/logout", logout);
router.get("/me", getMe);
router.put("/updateprofile", validateRequest(updateProfileSchema), updateProfile);
router.put("/updatepassword", validateRequest(updatePasswordSchema), updatePassword);

// Admin-only routes
router.post(
  "/register",
  authorize("admin"),
  validateRequest(registerSchema),
  registerAdmin
);

export default router;
