import { Router } from "express";
import multer from "multer";
import { getCurrentUser, updateUser } from "../controllers/user.controller";
import { updateUserValidator } from "../validators/user.validator";
import { validate } from "../middleware/validate";
import { authenticateToken } from "../middleware/auth";

const router = Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (_req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// All user routes require authentication
router.use(authenticateToken);

// GET /api/user - Get current user profile
router.get("/", getCurrentUser);

// PATCH /api/user - Update user profile (including avatar)
router.patch(
  "/",
  upload.single("avatar"),
  updateUserValidator,
  validate,
  updateUser
);

export default router;

