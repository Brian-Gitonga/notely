import express, { Express, Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from "./routes/auth.routes";
import entryRoutes from "./routes/entry.routes";
import userRoutes from "./routes/user.routes";

// Import database
import prisma from "./config/database";

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "OK", message: "Server is running" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/notes", entryRoutes); // Alias for entries
app.use("/api/entry", entryRoutes); // For single entry operations
app.use("/api/user", userRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled error:", err);
  
  // Handle multer errors
  if (err.message === "Only image files are allowed") {
    res.status(400).json({ message: err.message });
    return;
  }
  
  res.status(500).json({ message: "Internal server error" });
});

// Start server
const startServer = async () => {
  try {
    // Test database connection
    await prisma.$connect();
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📝 API Documentation:`);
      console.log(`   - Auth: POST /api/auth/register, /api/auth/login, /api/auth/logout, /api/auth/password`);
      console.log(`   - Entries: POST /api/entries, GET /api/entries, GET /api/entries/trash`);
      console.log(`   - Entry: GET /api/entry/:id, PATCH /api/entry/:id, DELETE /api/entry/:id, PATCH /api/entry/restore/:id`);
      console.log(`   - User: GET /api/user, PATCH /api/user`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received. Shutting down gracefully...");
  await prisma.$disconnect();
  process.exit(0);
});

startServer();

