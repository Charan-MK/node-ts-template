import Fastify from 'fastify';
import path from 'path';
import autoLoad from '@fastify/autoload'
import 'dotenv/config'
import type { FastifyInstance } from 'fastify';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function buildServer() {
    let fastify: FastifyInstance;
    try {
        fastify = Fastify();

        fastify
            .register(autoLoad, {
                dir: path.join(__dirname, '../configs'),
                forceESM: true
            })
            .register(autoLoad, {
                dir: path.join(__dirname, '../plugins'),
                forceESM: true
            })
            .register(autoLoad, {
                dir: path.join(__dirname, '../routes'),
                forceESM: true
            })

        return fastify;
    } catch (error) {
        console.error('error creating fastify instance', error);
        throw Error('error creating fastify instance')
    }
}

export default buildServer;
