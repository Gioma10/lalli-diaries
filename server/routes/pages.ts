import type { FastifyPluginAsync } from "fastify";
import { diariesCol, pagesCol } from "../collections.js";

type DiaryParams = { diaryId: string };
type PageParams = DiaryParams & { pageId: string };
type PageBody = { title: string; content: string; date: string };

const fields = {
  title: { type: "string", minLength: 1, maxLength: 200 },
  content: { type: "string", maxLength: 50000 },
  date: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" },
} as const;

const createBody = {
  type: "object",
  required: ["title", "content", "date"],
  properties: fields,
  additionalProperties: false,
} as const;

const updateBody = {
  type: "object",
  minProperties: 1,
  properties: fields,
  additionalProperties: false,
} as const;

const pagesRoutes: FastifyPluginAsync = async (fastify) => {
  // GET /api/diaries/:diaryId/pages
  fastify.get<{ Params: DiaryParams }>("/", async (request) => {
    const snap = await pagesCol(request.params.diaryId)
      .orderBy("date", "desc")
      .get();

    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  });

  // GET /api/diaries/:diaryId/pages/:pageId
  fastify.get<{ Params: PageParams }>("/:pageId", async (request, reply) => {
    const { diaryId, pageId } = request.params;
    const doc = await pagesCol(diaryId).doc(pageId).get();

    if (!doc.exists) {
      return reply.code(404).send({ error: "Pagina non trovata" });
    }

    return { id: doc.id, ...doc.data() };
  });

  // POST /api/diaries/:diaryId/pages
  fastify.post<{ Params: DiaryParams; Body: PageBody }>(
    "/",
    { schema: { body: createBody } },
    async (request, reply) => {
      const { diaryId } = request.params;

      const diary = await diariesCol.doc(diaryId).get();
      if (!diary.exists) {
        return reply.code(404).send({ error: "Diario non trovato" });
      }

      const now = new Date().toISOString();
      const data = { ...request.body, createdAt: now, updatedAt: now };
      const ref = await pagesCol(diaryId).add(data);

      return reply.code(201).send({ id: ref.id, ...data });
    },
  );

  // PATCH /api/diaries/:diaryId/pages/:pageId
  fastify.patch<{ Params: PageParams; Body: Partial<PageBody> }>(
    "/:pageId",
    { schema: { body: updateBody } },
    async (request, reply) => {
      const { diaryId, pageId } = request.params;
      const ref = pagesCol(diaryId).doc(pageId);

      if (!(await ref.get()).exists) {
        return reply.code(404).send({ error: "Pagina non trovata" });
      }

      await ref.update({
        ...request.body,
        updatedAt: new Date().toISOString(),
      });

      const updated = await ref.get();
      return { id: updated.id, ...updated.data() };
    },
  );

  // DELETE /api/diaries/:diaryId/pages/:pageId
  fastify.delete<{ Params: PageParams }>("/:pageId", async (request, reply) => {
    const { diaryId, pageId } = request.params;
    const ref = pagesCol(diaryId).doc(pageId);

    if (!(await ref.get()).exists) {
      return reply.code(404).send({ error: "Pagina non trovata" });
    }

    await ref.delete();
    return reply.code(204).send();
  });
};

export default pagesRoutes;
