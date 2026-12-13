import cors from "@fastify/cors";
import Fastify from "fastify";
import pagesRoutes from "./routes/diaries.js";
import diariesRoutes from "./routes/diaries.js";

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PATCH", "DELETE"],
});

await fastify.register(diariesRoutes, { prefix: "/api/diaries" });
await fastify.register(pagesRoutes, { prefix: "/api/diaries/:diaryId/pages" });

fastify.get("/", async () => ({ hello: "world" }));

const start = async () => {
  try {
    await fastify.listen({
      port: Number(process.env.PORT) || 4000,
      host: "0.0.0.0",
    });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
