import postgres from 'postgres';
import fastifyPlugin from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

async function postgrePlugin(fastify:FastifyInstance) {
    const postgresInstance = () => {
        const sql = postgres();
        return sql;
    }

    fastify.decorate('postgresInstance', postgresInstance)
}

export default fastifyPlugin(postgrePlugin);
 