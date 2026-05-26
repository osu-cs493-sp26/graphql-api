import bcrypt from 'bcryptjs'

import prisma from './lib/prisma.js'

import users from './data/users.json' with { type: 'json' }
import lodgings from './data/lodgings.json' with { type: 'json' }
import reservations from './data/reservations.json' with { type: 'json' }

/*
 * Pre-hash users' passwords before inserting into DB.
 */
users.forEach(user => {
    user.password = bcrypt.hashSync(user.password, 10)
})
const userResult = await prisma.user.createMany({ data: users })
console.log(`Created ${userResult.count} users`)

const lodgingResult = await prisma.lodging.createMany({ data: lodgings })
console.log(`Created ${lodgingResult.count} lodgings`)

const reservationResult = await prisma.reservation.createMany({ data: reservations })
console.log(`Created ${reservationResult.count} reservations`)

prisma.$disconnect()
