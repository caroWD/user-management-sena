import { sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { getTemporalNow } from '../../helpers/tempotal-helper'

export const usersSqliteTable = sqliteTable('users', {
  id: text('id').primaryKey(),
  username: text('username').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  gender: text('gender', { enum: ['male', 'female', 'non-binary'] })
    .notNull()
    .default('non-binary'),
  avatar: text('avatar')
    .$type<string | null>()
    .$onUpdate(() => null),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: text('role', { enum: ['admin', 'suport', 'regular'] })
    .notNull()
    .default('regular'),
  createdAt: text('created_at').notNull().default(getTemporalNow().toJSON()),
  updatedAt: text('updated_at').notNull().default(getTemporalNow().toJSON()),
  deletedAt: text('deleted_at')
    .$type<string | null>()
    .$onUpdate(() => null),
})
