import { Router } from 'express'
import bcrypt from 'bcryptjs'

import prisma from '../lib/prisma.js'
import { User } from '../lib/zod.js'

const router = Router()

router.post('/', async (req, res, next) => {
    const data = User.parse(req.body)
    data.password = await bcrypt.hash(data.password, 10)
    const user = await prisma.user.create({ data: data })
    res.status(201).send({ id: user.id })
})

router.get('/:id', async (req, res, next) => {
    const id = parseInt(req.params.id)
    const user = await prisma.user.findUnique({
        where: { id: id },
        omit: { password: true },
        include: { lodgings: true, reservations: true }
    })
    if (user) {
        res.status(200).send(user)
    } else {
        next()
    }
})

export default router
