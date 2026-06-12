import { clerkMiddleware, getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

export const withAuth = clerkMiddleware();

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ success: false, error: "Unauthorized", code: "UNAUTHORIZED", statusCode: 401 });
    return;
  }

  next();
}
