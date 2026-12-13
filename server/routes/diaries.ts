import type { FastifyPluginAsync } from "fastify";
import { diariesCol } from "../collections.js";

const diariesRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get("/", async () => {
    const snap = await diariesCol.orderBy("createdAt", "desc").get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  });

  // POST "/", PATCH "/:diaryId", DELETE "/:diaryId"

  fastify.get<{ Params: { diaryId: string } }>(
    "/:diaryId",
    async (request, reply) => {
      const doc = await diariesCol.doc(request.params.diaryId).get();

      if (!doc.exists) {
        return reply.code(404).send({ error: "Diario non trovato" });
      }

      return { id: doc.id, ...doc.data() };
    },
  );

  fastify.post<{ Body: { title: string } }>(
    "/",
    {
      schema: {
        body: {
          type: "object",
          required: ["title"],
          properties: {
            title: { type: "string", minLength: 1, maxLength: 100 },
          },
        },
      },
    },
    async (request, reply) => {
      const title = request.body.title.trim();

      if (!title) {
        return reply.code(400).send({ error: "Il titolo è obbligatorio" });
      }

      const now = new Date().toISOString();
      const data = { title, createdAt: now, updatedAt: now };
      const ref = await diariesCol.add(data);

      return reply.code(201).send({ id: ref.id, ...data });
    },
  );
};

export default diariesRoutes;
