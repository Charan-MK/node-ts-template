import type postgres from "postgres";
import type { constants } from "../configs/app.constants.ts";

declare module 'fastify' {
    interface FastifyInstance {
        postgresInstance: postgres;
        constants: constants
    }
}