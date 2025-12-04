import { Response } from "express";
import prisma from "../config/database";
import { AuthRequest } from "../middleware/auth";

// Create a new entry
export const createEntry = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { title, synopsis, content } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const entry = await prisma.entry.create({
      data: {
        title,
        synopsis,
        content,
        userId,
      },
    });

    res.status(201).json({
      message: "Entry created successfully",
      entry,
    });
  } catch (error) {
    console.error("Create entry error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all entries (non-deleted) for the authenticated user
export const getEntries = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const entries = await prisma.entry.findMany({
      where: {
        userId,
        isDeleted: false,
      },
      orderBy: {
        dateCreated: "desc",
      },
    });

    res.status(200).json({ entries });
  } catch (error) {
    console.error("Get entries error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all deleted entries (trash) for the authenticated user
export const getTrashEntries = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const entries = await prisma.entry.findMany({
      where: {
        userId,
        isDeleted: true,
      },
      orderBy: {
        lastUpdated: "desc",
      },
    });

    res.status(200).json({
      entries,
      message: "Items in trash will be permanently deleted after 30 days.",
    });
  } catch (error) {
    console.error("Get trash entries error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get a specific entry by ID
export const getEntryById = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const entry = await prisma.entry.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!entry) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    // If entry is deleted, return not found message
    if (entry.isDeleted) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    res.status(200).json({ entry });
  } catch (error) {
    console.error("Get entry by ID error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update an entry
export const updateEntry = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, synopsis, content } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    // Check if entry exists and belongs to user
    const existingEntry = await prisma.entry.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingEntry) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    if (existingEntry.isDeleted) {
      res.status(400).json({ message: "Cannot update a deleted entry" });
      return;
    }

    const entry = await prisma.entry.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(synopsis && { synopsis }),
        ...(content && { content }),
      },
    });

    res.status(200).json({
      message: "Entry updated successfully",
      entry,
    });
  } catch (error) {
    console.error("Update entry error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Soft delete an entry (mark as deleted)
export const deleteEntry = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    // Check if entry exists and belongs to user
    const existingEntry = await prisma.entry.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingEntry) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    if (existingEntry.isDeleted) {
      res.status(400).json({ message: "Entry is already deleted" });
      return;
    }

    await prisma.entry.update({
      where: { id },
      data: { isDeleted: true },
    });

    res.status(200).json({ message: "Entry deleted successfully" });
  } catch (error) {
    console.error("Delete entry error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Restore a deleted entry
export const restoreEntry = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    // Check if entry exists and belongs to user
    const existingEntry = await prisma.entry.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingEntry) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    if (!existingEntry.isDeleted) {
      res.status(400).json({ message: "Entry is not deleted" });
      return;
    }

    const entry = await prisma.entry.update({
      where: { id },
      data: { isDeleted: false },
    });

    res.status(200).json({
      message: "Entry restored successfully",
      entry,
    });
  } catch (error) {
    console.error("Restore entry error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Permanently delete an entry (hard delete)
export const permanentDeleteEntry = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    // Check if entry exists and belongs to user
    const existingEntry = await prisma.entry.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existingEntry) {
      res.status(404).json({ message: "Entry not found" });
      return;
    }

    // Only allow permanent deletion of already deleted entries
    if (!existingEntry.isDeleted) {
      res.status(400).json({
        message: "Entry must be in trash before permanent deletion"
      });
      return;
    }

    // Permanently delete the entry from database
    await prisma.entry.delete({
      where: { id },
    });

    res.status(200).json({
      message: "Entry permanently deleted successfully"
    });
  } catch (error) {
    console.error("Permanent delete entry error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

