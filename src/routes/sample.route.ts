import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify"

export default async (fastify: FastifyInstance) => {

    async function sampleHanlder(request:FastifyRequest, reply:FastifyReply) {
        fastify.log.trace('sampleHanlder starts');
        fastify.log.trace(`sampleHandler - request type: ${request.method}`);
        // fastify.log.trace(' these are constants: ', fastify.constants);
        fastify.log.trace('sampleHanlder ends');
        reply.status(200).send({ message: 'welcome to sample route of typescript template app'})
    }
    fastify.route({
        method: 'GET',
        url: '/sample',
        handler: sampleHanlder,

    })
}