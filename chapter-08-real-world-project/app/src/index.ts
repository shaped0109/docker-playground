import express, { Request, Response } from "express";
import { connectDB } from "./db";
import userProfileRoutes from "./routes/userProfile";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const apiList = {
  message: "User Profile API",
  endpoints: [
    { method: "GET",    path: "/api/users",     description: "List all user profiles" },
    { method: "GET",    path: "/api/users/:id", description: "Get a user profile by ID" },
    { method: "POST",   path: "/api/users",     description: "Create a new user profile" },
    { method: "PUT",    path: "/api/users/:id", description: "Update a user profile by ID" },
    { method: "DELETE", path: "/api/users/:id", description: "Delete a user profile by ID" },
    { method: "GET",    path: "/health",        description: "Health check" },
  ],
};

// API index — hitting / or /help returns all available routes
app.get(["/", "/help"], (_req: Request, res: Response) => {
  res.json(apiList);
});

// Health check
app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "OK" });
});

// User profile routes
app.use("/api/users", userProfileRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectDB();
