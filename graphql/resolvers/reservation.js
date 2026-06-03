import prisma from '../../lib/prisma.js'

export async function user(parent) {
    const user = await prisma.user.findUnique({
        where: { id: parent.userId }
    })
    return user
}

export async function lodging(parent) {
    const lodging = await prisma.lodging.findUnique({
        where: { id: parent.lodgingId }
    })
    return lodging
}
