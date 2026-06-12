import { Router } from "express";

import {
  createService,
  deleteService,
  getService,
  listServices,
  updateService,
} from "../controllers/services.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

export const serviceRouter = Router();

serviceRouter.get("/", listServices);
serviceRouter.get("/:id", getService);

serviceRouter.post("/", requireAuth, createService);
serviceRouter.patch("/:id", requireAuth, updateService);
serviceRouter.delete("/:id", requireAuth, deleteService);
