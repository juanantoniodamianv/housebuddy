import express, { Router, type Request, type Response } from "express";
import { Webhook } from "svix";

import { User } from "../models/user.model.js";

export const webhookRouter = Router();

webhookRouter.post(
  "/clerk",
  express.raw({ type: "application/json" }),
  async (req: Request, res: Response) => {
    const secret = process.env["CLERK_WEBHOOK_SECRET"];

    if (!secret) {
      res.status(500).json({ error: "Missing CLERK_WEBHOOK_SECRET" });
      return;
    }

    const svix_id = req.headers["svix-id"] as string;
    const svix_timestamp = req.headers["svix-timestamp"] as string;
    const svix_signature = req.headers["svix-signature"] as string;

    if (!svix_id || !svix_timestamp || !svix_signature) {
      res.status(400).json({ error: "Missing svix headers" });
      return;
    }

    const wh = new Webhook(secret);
    let evt: { type: string; data: Record<string, unknown> };

    try {
      evt = wh.verify(req.body as string, {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature,
      }) as typeof evt;
    } catch {
      res.status(400).json({ error: "Webhook verification failed" });
      return;
    }

    const { type, data } = evt;

    if (type === "user.created") {
      const emailAddress = (data["email_addresses"] as Array<{ email_address: string }>)[0];
      const role = (data["public_metadata"] as { role?: string } | undefined)?.role ?? "client";

      await User.create({
        clerkId: data["id"],
        email: emailAddress?.email_address ?? "",
        name: `${data["first_name"] ?? ""} ${data["last_name"] ?? ""}`.trim(),
        avatarUrl: data["image_url"],
        role,
      });
    }

    if (type === "user.updated") {
      const emailAddress = (data["email_addresses"] as Array<{ email_address: string }>)[0];

      await User.findOneAndUpdate(
        { clerkId: data["id"] },
        {
          email: emailAddress?.email_address,
          name: `${data["first_name"] ?? ""} ${data["last_name"] ?? ""}`.trim(),
          avatarUrl: data["image_url"],
        },
      );
    }

    if (type === "user.deleted") {
      await User.findOneAndDelete({ clerkId: data["id"] });
    }

    res.json({ received: true });
  },
);
