import postgres from 'postgres';
import fastifyPlugin from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

async function postgrePlugin(fastify:FastifyInstance) {
    const postgresInstance = () => {
        const sql = postgres(`${process.env.PG_DB_URL}`);
        return sql;
    }

    fastify.decorate('postgresInstance', postgresInstance)
}

export default fastifyPlugin(postgrePlugin);
 