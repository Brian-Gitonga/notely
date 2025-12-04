import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { verifyToken, createClerkClient } from "@clerk/express";
import prisma from "../config/database";
import { generateToken, AuthRequest } from "../middleware/auth";

// Initialize Clerk client
const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, username, email, password } = req.body;

    // Check if email already exists
    const existingEmail = await prisma.user.findUnique({
      where: { email },
    });

    if (existingEmail) {
      res.status(400).json({ message: "Email already in use" });
      return;
    }

    // Check if username already exists
    const existingUsername = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUsername) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        username,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        username: true,
        email: true,
        dateJoined: true,
      },
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { emailOrUsername, password } = req.body;

    // Find user by email or username
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: emailOrUsername }, { username: emailOrUsername }],
        isDeleted: false,
      },
    });

    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    // Generate JWT token
    const token = generateToken({
      id: user.id,
      email: user.email,
      username: user.username,
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        dateJoined: user.dateJoined,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (_req: Request, res: Response): Promise<void> => {
  // Since we're using JWT, logout is handled client-side by removing the token
  // This endpoint is for API completeness and can be used for token blacklisting if needed
  res.status(200).json({ message: "Logged out successfully" });
};

export const updatePassword = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    // Get user with current password
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);

    if (!isValidPassword) {
      res.status(400).json({ message: "Current password is incorrect" });
      return;
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Password update error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Google OAuth via Clerk
export const googleAuth = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { clerkToken } = req.body;

    if (!clerkToken) {
      res.status(400).json({ message: "Clerk token is required" });
      return;
    }

    // Verify the Clerk token
    let clerkUserId: string;
    try {
      const payload = await verifyToken(clerkToken, {
        secretKey: process.env.CLERK_SECRET_KEY!,
      });
      clerkUserId = payload.sub;
    } catch (tokenError) {
      console.error("Token verification error:", tokenError);
      res.status(401).json({ message: "Invalid Clerk token" });
      return;
    }

    // Get user details from Clerk
    const clerkUser = await clerkClient.users.getUser(clerkUserId);

    if (!clerkUser) {
      res.status(404).json({ message: "Clerk user not found" });
      return;
    }

    const email = clerkUser.emailAddresses[0]?.emailAddress;
    if (!email) {
      res.status(400).json({ message: "Email not found in Google account" });
      return;
    }

    // Extract user info from Clerk
    const firstName = clerkUser.firstName || email.split("@")[0];
    const lastName = clerkUser.lastName || "";
    const avatar = clerkUser.imageUrl || null;

    // Generate a unique username from email
    const baseUsername = email.split("@")[0].replace(/[^a-zA-Z0-9_]/g, "_");

    // Check if user already exists by email
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (user) {
      // User exists - update their info if needed
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          firstName: firstName || user.firstName,
          lastName: lastName || user.lastName,
          avatar: avatar || user.avatar,
          lastProfileUpdate: new Date(),
        },
      });
    } else {
      // Create new user
      // Check if username exists and make it unique if needed
      let username = baseUsername;
      let counter = 1;
      while (await prisma.user.findUnique({ where: { username } })) {
        username = `${baseUsername}${counter}`;
        counter++;
      }

      // Generate a random password for OAuth users (they won't use it)
      const randomPassword = Math.random().toString(36).slice(-16);
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(randomPassword, salt);

      user = await prisma.user.create({
        data: {
          firstName,
          lastName,
          username,
          email,
          password: hashedPassword,
          avatar,
        },
      });
    }

    // Generate JWT token for our app
    const token = generateToken({
      id: user.id,
      email: user.email,
      username: user.username,
    });

    res.status(200).json({
      message: "Google authentication successful",
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        dateJoined: user.dateJoined,
      },
    });
  } catch (error) {
    console.error("Google auth error:", error);
    res.status(500).json({ message: "Internal server error during Google authentication" });
  }
};
