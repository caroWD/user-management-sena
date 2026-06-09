import 'dotenv/config'

export const {
  NODE_ENV = 'development',
  PORT = '3000',
  ACCEPTED_ORIGINS = 'http://localhost:4000',
  DB_OPTION = 'sqlite',
  DB_FILE_NAME = 'file:local.db',
  DATABASE_URL = 'mysql://root:mypassword@localhost:3306/mysql',
  DATABASE_HOST = 'localhost',
  DATABASE_USER = 'root',
  DATABASE_PASSWORD = 'root',
  DATABASE_NAME = 'user_management',
  SALT_ROUNDS = '10',
} = process.env
