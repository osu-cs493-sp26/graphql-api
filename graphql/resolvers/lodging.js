import prisma from '../../lib/prisma.js'

export async function owner(parent) {
    const owner = await prisma.user.findUnique({
        where: { id: parent.ownerId }
    })
    return owner
}

export async function reservations(parent) {
    const reservations = await prisma.reservation.findMany({
        where: { lodgingId: parent.id }
    })
    return reservations
}
