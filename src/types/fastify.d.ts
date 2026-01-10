import 'fastify';
import type postgres from "postgres";
import type { constants } from "../configs/app.constants";

declare module 'fastify' {
    interface FastifyInstance {
        postgresInstance: postgres.Sql;
        constants: constants
    }
}