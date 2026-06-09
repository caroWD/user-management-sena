import { mysqlEnum, mysqlTable, varchar } from 'drizzle-orm/mysql-core'
import { getTemporalNow } from '../../helpers/tempotal-helper'

export const usersMysqlTable = mysqlTable('users', {
  id: varchar('id', { length: 40 }).primaryKey(),
  username: varchar('username', { length: 30 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  gender: mysqlEnum('gender', ['male', 'female', 'non-binary'])
    .notNull()
    .default('non-binary'),
  avatar: varchar('avatar', { length: 255 })
    .$type<string | null>()
    .$onUpdate(() => null),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 60 }).notNull(),
  role: mysqlEnum('role', ['admin', 'suport', 'regular'])
    .notNull()
    .default('admin'),
  createdAt: varchar('created_at', { length: 30 })
    .notNull()
    .default(getTemporalNow().toJSON()),
  updatedAt: varchar('updated_at', { length: 30 })
    .notNull()
    .default(getTemporalNow().toJSON()),
  deletedAt: varchar('deleted_at', { length: 30 })
    .$type<string | null>()
    .$onUpdate(() => null),
})
