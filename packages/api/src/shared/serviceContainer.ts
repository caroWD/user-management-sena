import { createClient } from '@libsql/client'
import { drizzle as sqliteDrizzle } from 'drizzle-orm/libsql'
import { drizzle as mysqlDrizzle } from 'drizzle-orm/mysql2'
import {
  DATABASE_HOST,
  DATABASE_NAME,
  DATABASE_PASSWORD,
  DATABASE_USER,
  DB_OPTION,
  DB_FILE_NAME,
} from '../config/config'
import { createPool } from 'mysql2/promise'
import { DrizzleMysqlUserRepository } from '../modules/users/infrastructure/repositories/DrizzleMysqlUserRepository'
import { UserShared } from '../modules/users/infrastructure/services/UserShared'
import type { IUserRepository } from '../modules/users/domain/IUserRepository'
import { DrizzleSqliteUserRepository } from '../modules/users/infrastructure/repositories/DrizzleSqliteUserRepository'

const client = createClient({ url: DB_FILE_NAME })
const sqliteDB = sqliteDrizzle({ client })

const poolConnection = createPool({
  host: DATABASE_HOST,
  user: DATABASE_USER,
  password: DATABASE_PASSWORD,
  database: DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export const mysqlDB = mysqlDrizzle({ client: poolConnection })

const userSqliteRepository: IUserRepository = new DrizzleSqliteUserRepository(
  sqliteDB
)
const userMysqlRepository: IUserRepository = new DrizzleMysqlUserRepository(
  mysqlDB
)

export const serviceContainer = {
  user: new UserShared(
    DB_OPTION === 'sqlite' ? userSqliteRepository : userMysqlRepository
  ),
}
