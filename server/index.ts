import cors from "@fastify/cors";
import Fastify from "fastify";
import type { Firestore } from "firebase-admin/firestore";
import { db } from "./firebase.js";

declare module "fastify" {
	interface FastifyInstance {
		db: Firestore;
	}
}

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
	origin: process.env.FRONTEND_URL,
});

fastify.decorate("db", db);

fastify.get("/", async () => ({ hello: "world" }));

fastify.get("/health/db", async () => {
	const snap = await fastify.db.collection("_ping").limit(1).get();
	return { ok: true, empty: snap.empty };
});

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
