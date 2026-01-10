import type postgres from 'postgres'
import type { FastifyInstance } from 'fastify'
import { describe, it, expect, jest } from '@jest/globals'
import build from '../helper.js'

describe('Routes test suite', () => {
    let fastify: FastifyInstance

    beforeAll(async () => {
        fastify = await build()
    })

    afterAll(async () => {
        await fastify.close()
    })

    it('should print constant values and db response', async () => {
        const logMock = jest
            .spyOn(fastify.log, 'trace')
            .mockImplementation(() => { })

        const mockPg = (() =>
            Promise.resolve([{ id: 1, name: 'John' }])
        ) as Partial<postgres.Sql> as postgres.Sql

        fastify.postgresInstance = mockPg

        await fastify.inject({
            method: 'GET',
            url: '/sample',
        })

        expect(logMock).toHaveBeenCalledWith(
            'sampleHandler - request type: GET'
        )
    })
})
