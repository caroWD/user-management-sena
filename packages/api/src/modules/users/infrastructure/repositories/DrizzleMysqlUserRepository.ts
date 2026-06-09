import type { MySql2Database } from 'drizzle-orm/mysql2'
import type { IUserRepository } from '../../domain/IUserRepository'
import type { User } from '../../domain/models/User'
import type { UserEmail } from '../../domain/value-objects/UserEmail'
import type { UserId } from '../../domain/value-objects/UserId'
import type { UserPassword } from '../../domain/value-objects/UserPassword'
import { UserMapper } from '../services/UserMapper'
import { usersMysqlTable } from '../../../../db/schemas/mysql-schema'
import { DrizzleError, eq } from 'drizzle-orm'
import { UserNotFoundError } from '../../domain/UserErrors'
import { compare, genSalt, hash } from 'bcryptjs'
import { SALT_ROUNDS } from '../../../../config/config'
import { getTemporalNow } from '../../../../helpers/tempotal-helper'
import type { UserUserName } from '../../domain/value-objects/UserUserName'

export class DrizzleMysqlUserRepository implements IUserRepository {
  private readonly _db: MySql2Database

  constructor(db: MySql2Database) {
    this._db = db
  }

  async add(user: User): Promise<void> {
    const userMapped = await UserMapper.mapToUserMysqlInsert(user)

    const [result] = await this._db.insert(usersMysqlTable).values(userMapped)

    if (!result.affectedRows)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async edit(user: User): Promise<void> {
    const userMapped = await UserMapper.mapToUserMysqlInsert(user)

    const [result] = await this._db
      .update(usersMysqlTable)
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
      .where(eq(usersMysqlTable.id, user.id.value))

    if (!result.affectedRows)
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
      .select({ password: usersMysqlTable.password })
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.id, id.value))
    if (!user) throw new UserNotFoundError('¡El usuario no existe!')

    if (!(await compare(currentPassword.value, user.password)))
      throw new UserNotFoundError('¡Usuario no autorizado!')

    const [result] = await this._db
      .update(usersMysqlTable)
      .set({
        password: await hash(
          newPassword.value,
          await genSalt(Number(SALT_ROUNDS))
        ),
        updatedAt: getTemporalNow().toJSON(),
      })
      .where(eq(usersMysqlTable.id, id.value))

    if (!result.affectedRows)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async toggleArchive(id: UserId): Promise<void> {
    const [user] = await this._db
      .select({ deletedAt: usersMysqlTable.deletedAt })
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.id, id.value))
    if (!user) throw new UserNotFoundError('¡El usuario no existe!')

    const [result] = await this._db
      .update(usersMysqlTable)
      .set({
        updatedAt: getTemporalNow().toJSON(),
        deletedAt: !user.deletedAt ? getTemporalNow().toJSON() : null,
      })
      .where(eq(usersMysqlTable.id, id.value))

    if (!result.affectedRows)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async remove(id: UserId): Promise<void> {
    const [result] = await this._db
      .delete(usersMysqlTable)
      .where(eq(usersMysqlTable.id, id.value))

    if (!result.affectedRows)
      throw new DrizzleError({
        message: '¡Algo salio mal! Comuniquese con el administrador.',
      })
  }

  async findAll(): Promise<User[]> {
    const users = await this._db.select().from(usersMysqlTable)

    return !users.length
      ? []
      : await Promise.all(
          users.map(async (user) => await UserMapper.mapToUser(user))
        )
  }

  async findOne(id: UserId): Promise<User | null> {
    const [user] = await this._db
      .select()
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.id, id.value))

    return !user ? null : await UserMapper.mapToUser(user)
  }

  async auth(email: UserEmail): Promise<User | null> {
    const [user] = await this._db
      .select()
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.email, email.value))

    return !user ? null : await UserMapper.mapToUser(user)
  }
  async ensureUserNameAlreadyExists(username: UserUserName): Promise<boolean> {
    const [user] = await this._db
      .select()
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.username, username.value))

    return !user ? false : true
  }

  async ensureEmailAlreadyExist(email: UserEmail): Promise<boolean> {
    const [user] = await this._db
      .select({ email: usersMysqlTable.email })
      .from(usersMysqlTable)
      .where(eq(usersMysqlTable.email, email.value))

    return !user ? false : true
  }
}
