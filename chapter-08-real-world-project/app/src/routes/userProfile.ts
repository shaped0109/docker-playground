import { Router, Request, Response } from "express";
import { UserProfile } from "../models/UserProfile";

const router = Router();

// GET /api/users — list all profiles
router.get("/", async (_req: Request, res: Response) => {
  try {
    const users = await UserProfile.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// GET /api/users/:id — get one profile
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const user = await UserProfile.findById(req.params.id);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

// POST /api/users — create a profile
router.post("/", async (req: Request, res: Response) => {
  try {
    const user = await UserProfile.create(req.body);
    res.status(201).json(user);
  } catch (err: any) {
    if (err.code === 11000) {
      res.status(409).json({ error: "Email already exists" });
      return;
    }
    res.status(400).json({ error: err.message });
  }
});

// PUT /api/users/:id — update a profile
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const user = await UserProfile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json(user);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/users/:id — delete a profile
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const user = await UserProfile.findByIdAndDelete(req.params.id);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

export default router;
