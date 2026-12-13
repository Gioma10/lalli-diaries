import type { FastifyPluginAsync } from "fastify";
import { pagesCol } from "../collections.js";

const pagesRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Params: { diaryId: string } }>("/", async (request) => {
    const snap = await pagesCol(request.params.diaryId)
      .orderBy("date", "desc")
      .get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  });
};

export default pagesRoutes;
