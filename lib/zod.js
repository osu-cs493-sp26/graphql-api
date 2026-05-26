import * as z from "zod"

export const Lodging = z.object({
    name: z.string(),
    description: z.string(),
    street: z.string(),
    city: z.string(),
    state: z.string().length(2).regex(/^[A-Za-z]+$/).toUpperCase(),
    zip: z.string().length(5).regex(/^[0-9]+$/),
    price: z.number().positive(),
    ownerId: z.int().positive()
})

export const Reservation = z.object({
    start: z.iso.datetime(),
    end: z.iso.datetime(),
    lodgingId: z.int().positive(),
    userId: z.int().positive()
})

export const User = z.object({
    email: z.email(),
    password: z.string()
})
