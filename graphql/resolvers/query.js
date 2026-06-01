import prisma from '../../lib/prisma.js'

export async function lodging() {
    const lodgings = await prisma.lodging.findMany()
    return lodgings
}
