import prisma from '../../lib/prisma.js'
import { Reservation } from '../../lib/zod.js'

export async function createReservation(_, args) {
    const data = Reservation.parse(args)
    const reservation = await prisma.reservation.create({ data: data })
    return reservation
}
