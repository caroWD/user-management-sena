import { defineConfig } from 'drizzle-kit'
import { DATABASE_URL, DB_FILE_NAME, DB_OPTION } from './config'

export default defineConfig({
  out: './drizzle',
  schema:
    DB_OPTION === 'sqlite'
      ? './src/db/schemas/sqlite-schema.ts'
      : './src/db/schemas/mysql-schema.ts',
  dialect: DB_OPTION === 'sqlite' ? 'sqlite' : 'mysql',
  dbCredentials: {
    url: DB_OPTION === 'sqlite' ? DB_FILE_NAME : DATABASE_URL,
  },
})
