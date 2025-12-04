import { Router } from "express";
import {
  register,
  login,
  logout,
  updatePassword,
  googleAuth,
} from "../controllers/auth.controller";
import {
  registerValidator,
  loginValidator,
  passwordUpdateValidator,
} from "../validators/auth.validator";
import { validate } from "../middleware/validate";
import { authenticateToken } from "../middleware/auth";

const router = Router();

// POST /api/auth/register - Register a new user
router.post("/register", registerValidator, validate, register);

// POST /api/auth/login - Login a user
router.post("/login", loginValidator, validate, login);

// POST /api/auth/logout - Logout a user
router.post("/logout", authenticateToken, logout);

// POST /api/auth/password - Update user password
router.post(
  "/password",
  authenticateToken,
  passwordUpdateValidator,
  validate,
  updatePassword
);

// POST /api/auth/google - Google OAuth via Clerk
router.post("/google", googleAuth);

export default router;

