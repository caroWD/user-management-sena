import type { LibSQLDatabase } from 'drizzle-orm/libsql'
import type { IUserRepository } from '../../domain/IUserRepository'
import type { User } from '../../domain/models/User'
import type { UserEmail } from '../../domain/value-objects/UserEmail'
import type { UserId } from '../../domain/value-objects/UserId'
import type { UserPassword } from '../../domain/value-objects/UserPassword'
import { UserMapper } from '../services/UserMapper'
import { usersSqliteTable } from '../../../../db/schemas/sqlite-schema'
import { DrizzleError, eq } from 'drizzle-orm'
import { compare, genSalt, hash } from 'bcryptjs'
import { SALT_ROUNDS } from '../../../../config/config'
import { UserNotFoundError } from '../../domain/UserErrors'
import { getTemporalNow } from '../../../../helpers/tempotal-helper'
import type { UserUserName } from '../../domain/value-objects/UserUserName'

export class DrizzleSqliteUserRepository implements IUserRepository {
  private readonly _db: LibSQLDatabase

  constructor(db: LibSQLDatabase) {
    this._db = db
  }

  async add(user: User): Promise<void> {
    const userMapped = await UserMapper.mapToUserSqliteInsert(user)

    const { rowsAffected } = await this._db
      .insert(usersSqliteTable)
      .values(userMapped)

    if (!rowsAffected)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async edit(user: User): Promise<void> {
    const userMapped = await UserMapper.mapToUserSqliteInsert(user)

    const { rowsAffected } = await this._db
      .update(usersSqliteTable)
      .set({
        username: userMapped.username,
        firstName: userMapped.firstName,
        lastName: userMapped.lastName,
        gender: userMapped.gender,
        avatar: userMapped.avatar,
        email: userMapped.email,
        role: userMapped.role,
        updatedAt: userMapped.updatedAt,
      })
      .where(eq(usersSqliteTable.id, user.id.value))

    if (!rowsAffected)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async changePassword(
    id: UserId,
    currentPassword: UserPassword,
    newPassword: UserPassword
  ): Promise<void> {
    const [user] = await this._db
      .select({ password: usersSqliteTable.password })
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.id, id.value))
    if (!user) throw new UserNotFoundError('¡El usuario no existe!')

    if (!(await compare(currentPassword.value, user.password)))
      throw new UserNotFoundError('¡Usuario no autorizado!')

    const { rowsAffected } = await this._db
      .update(usersSqliteTable)
      .set({
        password: await hash(
          newPassword.value,
          await genSalt(Number(SALT_ROUNDS))
        ),
        updatedAt: getTemporalNow().toJSON(),
      })
      .where(eq(usersSqliteTable.id, id.value))

    if (!rowsAffected)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async toggleArchive(id: UserId): Promise<void> {
    const [user] = await this._db
      .select({ deletedAt: usersSqliteTable.deletedAt })
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.id, id.value))
    if (!user) throw new UserNotFoundError('¡El usuario no existe!')

    const { rowsAffected } = await this._db
      .update(usersSqliteTable)
      .set({
        updatedAt: getTemporalNow().toJSON(),
        deletedAt: !user.deletedAt ? getTemporalNow().toJSON() : null,
      })
      .where(eq(usersSqliteTable.id, id.value))

    if (!rowsAffected)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async remove(id: UserId): Promise<void> {
    const { rowsAffected } = await this._db
      .delete(usersSqliteTable)
      .where(eq(usersSqliteTable.id, id.value))

    if (!rowsAffected)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async findAll(): Promise<User[]> {
    const users = await this._db.select().from(usersSqliteTable)

    return !users.length
      ? []
      : await Promise.all(
          users.map(async (user) => await UserMapper.mapToUser(user))
        )
  }

  async findOne(id: UserId): Promise<User | null> {
    const [user] = await this._db
      .select()
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.id, id.value))

    return !user ? null : await UserMapper.mapToUser(user)
  }

  async auth(email: UserEmail): Promise<User | null> {
    const [user] = await this._db
      .select()
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.email, email.value))

    return !user ? null : await UserMapper.mapToUser(user)
  }

  async ensureUserNameAlreadyExists(username: UserUserName): Promise<boolean> {
    const [user] = await this._db
      .select()
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.username, username.value))

    return !user ? false : true
  }

  async ensureEmailAlreadyExist(email: UserEmail): Promise<boolean> {
    const [user] = await this._db
      .select({ email: usersSqliteTable.email })
      .from(usersSqliteTable)
      .where(eq(usersSqliteTable.email, email.value))

    return !user ? false : true
  }
}
