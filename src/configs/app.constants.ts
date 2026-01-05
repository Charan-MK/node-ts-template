import fastifyPlugin from 'fastify-plugin';
import type { FastifyInstance } from 'fastify';

export const constants = {
    API_VERSION: 'v1',
} as const;

export default fastifyPlugin(async (fastify: FastifyInstance) => {
    fastify.decorate('constants', constants);
});
