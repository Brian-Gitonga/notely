import { Router } from "express";
import {
  createEntry,
  getEntries,
  getTrashEntries,
  getEntryById,
  updateEntry,
  deleteEntry,
  restoreEntry,
  permanentDeleteEntry,
} from "../controllers/entry.controller";
import {
  createEntryValidator,
  updateEntryValidator,
  entryIdValidator,
} from "../validators/entry.validator";
import { validate } from "../middleware/validate";
import { authenticateToken } from "../middleware/auth";

const router = Router();

// All entry routes require authentication
router.use(authenticateToken);

// POST /api/entries - Create a new entry
router.post("/", createEntryValidator, validate, createEntry);

// GET /api/entries - Get all entries (non-deleted) for the user
router.get("/", getEntries);

// GET /api/entries/trash - Get all deleted entries
router.get("/trash", getTrashEntries);

// GET /api/entry/:id - Get a specific entry
router.get("/:id", entryIdValidator, validate, getEntryById);

// PATCH /api/entry/:id - Update a specific entry
router.patch("/:id", updateEntryValidator, validate, updateEntry);

// PATCH /api/entry/restore/:id - Restore a deleted entry
router.patch("/restore/:id", entryIdValidator, validate, restoreEntry);

// DELETE /api/entry/:id - Soft delete a specific entry
router.delete("/:id", entryIdValidator, validate, deleteEntry);

// DELETE /api/entry/permanent/:id - Permanently delete a specific entry
router.delete("/permanent/:id", entryIdValidator, validate, permanentDeleteEntry);

export default router;

