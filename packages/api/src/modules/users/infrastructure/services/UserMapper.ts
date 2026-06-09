import { genSalt, hash } from 'bcryptjs'
import { usersSqliteTable } from '../../../../db/schemas/sqlite-schema'
import { User } from '../../domain/models/User'
import { SALT_ROUNDS } from '../../../../config/config'
import { UserId } from '../../domain/value-objects/UserId'
import { UserFirstName } from '../../domain/value-objects/UserFirstName'
import { UserEmail } from '../../domain/value-objects/UserEmail'
import { UserPassword } from '../../domain/value-objects/UserPassword'
import { UserRole } from '../../domain/value-objects/UserRole'
import { UserCreatedAt } from '../../domain/value-objects/UserCreatedAt'
import { getTemporalFrom } from '../../../../helpers/tempotal-helper'
import { UserUpdatedAt } from '../../domain/value-objects/UserUpdatedAt'
import { UserDeletedAt } from '../../domain/value-objects/UserDeletedAt'
import { UserDto } from '../../domain/models/UserDto'
import { UserBasicDto } from '../../domain/models/UserBasicDto'
import { UserAuthDto } from '../../domain/models/UserAuthDto'
import { UserUserName } from '../../domain/value-objects/UserUserName'
import { UserLastName } from '../../domain/value-objects/UserLastName'
import { UserGender } from '../../domain/value-objects/UserGender'
import { UserAvatar } from '../../domain/value-objects/UserAvatar'
import type { usersMysqlTable } from '../../../../db/schemas/mysql-schema'

export class UserMapper {
  public static async mapToUserSqliteInsert(
    user: User
  ): Promise<typeof usersSqliteTable.$inferInsert> {
    return {
      id: user.id.value,
      username: user.username.value,
      firstName: user.firstName.value,
      lastName: user.lastName.value,
      gender: user.gender.value,
      avatar: user.avatar.value,
      email: user.email.value,
      password: await hash(
        user.password.value,
        await genSalt(Number(SALT_ROUNDS))
      ),
      createdAt: user.createdAt.value.toJSON(),
      updatedAt: user.updatedAt.value.toJSON(),
      deletedAt: user.deletedAt.value?.toJSON() || null,
    }
  }

  public static async mapToUserMysqlInsert(
    user: User
  ): Promise<typeof usersMysqlTable.$inferInsert> {
    return {
      id: user.id.value,
      username: user.username.value,
      firstName: user.firstName.value,
      lastName: user.lastName.value,
      gender: user.gender.value,
      avatar: user.avatar.value,
      email: user.email.value,
      password: await hash(
        user.password.value,
        await genSalt(Number(SALT_ROUNDS))
      ),
      createdAt: user.createdAt.value.toJSON(),
      updatedAt: user.updatedAt.value.toJSON(),
      deletedAt: user.deletedAt.value?.toJSON() || null,
    }
  }

  public static async mapToUser(
    user: typeof usersSqliteTable.$inferSelect
  ): Promise<User> {
    return new User(
      UserId.create(user.id),
      UserUserName.create(user.username),
      UserFirstName.create(user.firstName),
      UserLastName.create(user.lastName),
      UserGender.create(user.gender),
      UserAvatar.create(user.avatar),
      UserEmail.create(user.email),
      UserPassword.create(user.password),
      UserRole.create(user.role),
      UserCreatedAt.create(getTemporalFrom(user.createdAt)),
      UserUpdatedAt.create(getTemporalFrom(user.updatedAt)),
      UserDeletedAt.create(
        !user.deletedAt ? null : getTemporalFrom(user.deletedAt)
      )
    )
  }

  public static async mapToUserDto(user: User): Promise<UserDto> {
    return new UserDto(
      user.id.value,
      user.username.value,
      user.firstName.value,
      user.lastName.value,
      user.fullName,
      user.gender.value,
      user.avatar.value,
      user.email.value,
      user.role.value,
      user.createdAt.value.toJSON(),
      user.updatedAt.value.toJSON(),
      user.deletedAt.value?.toJSON() || null
    )
  }

  public static async mapToUserBasicDto(user: User): Promise<UserBasicDto> {
    return new UserBasicDto(
      user.id.value,
      user.username.value,
      user.firstName.value,
      user.lastName.value,
      user.fullName,
      user.gender.value,
      user.avatar.value,
      user.email.value,
      user.createdAt.value.toJSON(),
      user.updatedAt.value.toJSON()
    )
  }

  public static async mapToUserAuthDto(user: User): Promise<UserAuthDto> {
    return new UserAuthDto(
      user.id.value,
      user.username.value,
      user.fullName,
      user.avatar.value,
      user.gender.value,
      user.email.value,
      user.password.value,
      user.role.value
    )
  }
}
