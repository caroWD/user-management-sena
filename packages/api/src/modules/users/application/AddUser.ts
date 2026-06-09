import { getTemporalNow } from '../../../helpers/tempotal-helper'
import type { IUserRepository } from '../domain/IUserRepository'
import { User } from '../domain/models/User'
import {
  UserEmailAlreadyExistsError,
  UserUserNameAlreadyExistsError,
} from '../domain/UserErrors'
import { UserCreatedAt } from '../domain/value-objects/UserCreatedAt'
import { UserDeletedAt } from '../domain/value-objects/UserDeletedAt'
import { UserEmail } from '../domain/value-objects/UserEmail'
import { UserId } from '../domain/value-objects/UserId'
import { UserFirstName } from '../domain/value-objects/UserFirstName'
import { UserPassword } from '../domain/value-objects/UserPassword'
import { UserRole, type Role } from '../domain/value-objects/UserRole'
import { UserUpdatedAt } from '../domain/value-objects/UserUpdatedAt'
import { UserUserName } from '../domain/value-objects/UserUserName'
import { UserLastName } from '../domain/value-objects/UserLastName'
import { UserGender, type Gender } from '../domain/value-objects/UserGender'
import { UserAvatar } from '../domain/value-objects/UserAvatar'

export class AddUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    gender: Gender,
    avatar: string | null,
    email: string,
    password: string,
    role: Role
  ): Promise<void> {
    const userUserName = UserUserName.create(username)
    const userUserNameExists =
      await this._userRepository.ensureUserNameAlreadyExists(userUserName)
    if (userUserNameExists)
      throw new UserUserNameAlreadyExistsError(
        '¡El nombre de usuario ya existe!'
      )

    const userEmail = UserEmail.create(email)
    const userEmailExists =
      await this._userRepository.ensureEmailAlreadyExist(userEmail)
    if (userEmailExists)
      throw new UserEmailAlreadyExistsError('!El correo electrónico ya existe!')

    return await this._userRepository.add(
      new User(
        UserId.create(id),
        userUserName,
        UserFirstName.create(firstName),
        UserLastName.create(lastName),
        UserGender.create(gender),
        UserAvatar.create(avatar),
        userEmail,
        UserPassword.create(password),
        UserRole.create(role),
        UserCreatedAt.create(getTemporalNow()),
        UserUpdatedAt.create(getTemporalNow()),
        UserDeletedAt.create(null)
      )
    )
  }
}
