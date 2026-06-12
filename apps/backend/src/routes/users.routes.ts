import { Router } from "express";

import { getProfile, getWorkerById, updateProfile } from "../controllers/users.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const userRouter = Router();

userRouter.get("/me", requireAuth, getProfile);
userRouter.patch("/me", requireAuth, updateProfile);
userRouter.get("/workers/:id", getWorkerById);
