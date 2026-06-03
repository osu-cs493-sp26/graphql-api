import prisma from '../../lib/prisma.js'

export async function lodgings() {
    const lodgings = await prisma.lodging.findMany()
    return lodgings
}

export async function lodging(parent, args, contextValue, info) {
    const id = args.id
    const lodging = await prisma.lodging.findUnique({ where: { id: id }})
    return lodging
}
