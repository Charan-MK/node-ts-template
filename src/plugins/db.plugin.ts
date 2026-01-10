import postgres from 'postgres';
import fp from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

async function postgrePlugin(fastify: FastifyInstance) {
    try {
        // Create a single shared connection pool
        const sql = postgres(process.env.PG_DB_URL as string);

        // Decorate Fastify instance with the pool
        fastify.decorate('postgresInstance', sql);

        // Close pool on server shutdown
        fastify.addHook('onClose', async () => {
            await sql.end();
        });
    } catch (error) {
        const err = error as Error;
        fastify.log.error('error creating postgres client %O', err);
    }
}

export default fp(postgrePlugin);
