import type { FastifyPluginAsync } from "fastify";
import { diariesCol } from "../collections.js";

const diariesRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get("/", async () => {
    const snap = await diariesCol.orderBy("createdAt", "desc").get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  });

  // POST "/", PATCH "/:diaryId", DELETE "/:diaryId"
};

export default diariesRoutes;
