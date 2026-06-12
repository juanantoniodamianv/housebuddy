import "express-async-errors";
import "dotenv/config";

import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env["PORT"] ?? 4000;

async function bootstrap() {
  await connectDatabase();
  const app = createApp();

  app.listen(PORT, () => {
    console.warn(`[server] Running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("[server] Fatal startup error:", err);
  process.exit(1);
});
