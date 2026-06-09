import { genSaltSync, hashSync } from 'bcryptjs'
import { SALT_ROUNDS } from '../../config'
import type { usersSqliteTable } from '../../../db/schemas/sqlite-schema'

const salt = genSaltSync(Number(SALT_ROUNDS))

export const sqliteUsers: (typeof usersSqliteTable.$inferInsert)[] = [
  {
    id: '019e9892-4c9b-777b-82d5-72fd55d9bebb',
    username: '@elio-ramirez',
    firstName: 'Elio',
    lastName: 'Ramírez',
    gender: 'male',
    avatar: 'https://randomuser.me/api/portraits/med/men/22.jpg',
    email: 'elio@ejemplo.com',
    password: hashSync('Elio123/*', salt),
    role: 'admin',
  },
  {
    id: '019e9893-d65c-706a-ab9f-1a1c2d57efb3',
    username: '@juan-perez',
    firstName: 'Juan',
    lastName: 'Pérez',
    gender: 'male',
    avatar: 'https://randomuser.me/api/portraits/med/men/76.jpg',
    email: 'juan@ejemplo.com',
    password: hashSync('Juan123/*', salt),
  },
  {
    id: '019e9893-f01c-7dbb-82a9-f73c9939cef2',
    username: '@maria-garcia',
    firstName: 'María',
    lastName: 'García',
    gender: 'female',
    avatar: 'https://randomuser.me/api/portraits/med/women/13.jpg',
    email: 'maria@ejemplo.com',
    password: hashSync('Maria123/*', salt),
  },
]
