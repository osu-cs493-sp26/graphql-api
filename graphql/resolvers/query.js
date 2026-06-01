import prisma from '../../lib/prisma.js'

export async function lodgings() {
    const lodgings = await prisma.lodging.findMany()
    return lodgings
}
