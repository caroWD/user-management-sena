import { createClient } from '@libsql/client'
import {
  DATABASE_HOST,
  DATABASE_NAME,
  DATABASE_PASSWORD,
  DATABASE_USER,
  DB_FILE_NAME,
  DB_OPTION,
} from './config'
import { createPool } from 'mysql2/promise'
import { drizzle as sqliteDrizzle } from 'drizzle-orm/libsql'
import { drizzle as mysqlDrizzle } from 'drizzle-orm/mysql2'
import { usersSqliteTable } from '../db/schemas/sqlite-schema'
import { sqliteUsers } from './initial-records/sqlite/sqlite-users'
import { usersMysqlTable } from '../db/schemas/mysql-schema'
import { mysqlUsers } from './initial-records/mysql/mysql-users'

const clientSqlite = createClient({ url: DB_FILE_NAME })

const poolConnection = createPool({
  host: DATABASE_HOST,
  user: DATABASE_USER,
  password: DATABASE_PASSWORD,
  database: DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

export const sqliteDB = sqliteDrizzle({ client: clientSqlite })

export const mysqlDB = mysqlDrizzle({ client: poolConnection })

const main = async (): Promise<void> => {
  if (DB_OPTION === 'sqlite') {
    await sqliteDB.insert(usersSqliteTable).values(sqliteUsers)
  } else {
    await mysqlDB.insert(usersMysqlTable).values(mysqlUsers)
  }
}

main()
