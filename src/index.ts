import Fastify from 'fastify';
import path from 'path';
import autoLoad from '@fastify/autoload'
import 'dotenv/config'
import type { FastifyInstance } from 'fastify';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function buildServer() {
    let fastify: FastifyInstance;
    try {
        fastify = Fastify({
            logger: {
                level: 'trace',
            },
        });

        fastify
        .register(autoLoad, {
            dir: path.join(__dirname, 'configs'),
            forceESM: true
        })
        .register(autoLoad, {
            dir: path.join(__dirname, 'plugins'),
            forceESM: true
        })
        .register(autoLoad, {
            dir: path.join(__dirname, 'routes'),
            forceESM: true
        })

        if (process.env.PORT) {
            await fastify.listen({ port: Number(process.env.PORT), host: '127.0.0.1' });
            console.log(fastify.printRoutes());
            fastify.log.trace(`server listening on server http://localhost:${Number(process.env.PORT)}`)
        } else {
            await fastify.listen({ host: '127.0.0.1' });
        }
    } catch (error) {
        console.error('error creating fastify instance', error);
    }
}

await buildServer();
