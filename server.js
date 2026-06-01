import express from 'express'
import morgan from 'morgan'
import * as z from 'zod'
import {
    PrismaClientValidationError,
    PrismaClientKnownRequestError
} from "@prisma/client/runtime/client.js"
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import gql from 'graphql-tag'
import fs from 'node:fs/promises'

import api from './api/index.js'
import * as resolvers from './graphql/resolvers/index.js'

const app = express()
const port = process.env.PORT || 8000

const schema = await fs.readFile("./graphql/schema.graphql", "utf-8")
const typeDefs = gql(schema)

const apolloServer = new ApolloServer({ typeDefs, resolvers })
await apolloServer.start()

/*
 * Use the popular logger Morgan: https://github.com/expressjs/morgan.
 */
app.use(morgan('dev'))

app.use(express.json())

/*
 * API endpoints are factored into the api/ directory.
 */
app.use('/', api)

app.use("/graphql", expressMiddleware(apolloServer))

app.use((err, req, res, next) => {
    console.log("== in custom error handler")
    if (err instanceof z.ZodError) {
        res.status(400).send({
            err: z.prettifyError(err)
        })
    } else if (err instanceof PrismaClientValidationError) {
        res.status(400).send({
            err: err.message
        })
    } else if (err instanceof PrismaClientKnownRequestError) {
        next()
    } else {
        console.error(err)
        res.status(500).send(err)
    }

})

app.use('*splat', (req, res, next) => {
    res.status(404).send({
        err: `This URL was not recognized: ${req.originalUrl}`
    })
})

app.listen(port, () => {
    console.log("== Server is listening on port:", port)
})
