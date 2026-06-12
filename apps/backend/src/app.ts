import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { errorHandler } from "./middleware/error.middleware.js";
import { bookingRouter } from "./routes/bookings.routes.js";
import { serviceRouter } from "./routes/services.routes.js";
import { userRouter } from "./routes/users.routes.js";
import { webhookRouter } from "./routes/webhooks.routes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env["FRONTEND_URL"] ?? "http://localhost:3000",
      credentials: true,
    }),
  );
  app.use(morgan("dev"));

  app.use("/api/webhooks", webhookRouter);

  app.use(express.json());

  app.use("/api/users", userRouter);
  app.use("/api/services", serviceRouter);
  app.use("/api/bookings", bookingRouter);

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  app.use(errorHandler);

  return app;
}
