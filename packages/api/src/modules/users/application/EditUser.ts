import { getTemporalNow } from '../../../helpers/tempotal-helper'
import type { IUserRepository } from '../domain/IUserRepository'
import { User } from '../domain/models/User'
import {
  UserEmailAlreadyExistsError,
  UserNotFoundError,
  UserUserNameAlreadyExistsError,
} from '../domain/UserErrors'
import { UserEmail } from '../domain/value-objects/UserEmail'
import { UserId } from '../domain/value-objects/UserId'
import { UserFirstName } from '../domain/value-objects/UserFirstName'
import { UserRole, type Role } from '../domain/value-objects/UserRole'
import { UserUpdatedAt } from '../domain/value-objects/UserUpdatedAt'
import { UserGender, type Gender } from '../domain/value-objects/UserGender'
import { UserUserName } from '../domain/value-objects/UserUserName'
import { UserLastName } from '../domain/value-objects/UserLastName'
import { UserAvatar } from '../domain/value-objects/UserAvatar'

export class EditUser {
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
    role: Role
  ): Promise<void> {
    const userToEdit = await this._userRepository.findOne(UserId.create(id))
    if (!userToEdit) throw new UserNotFoundError('¡El usuario no existe!')

    const userUserName = UserUserName.create(username)
    if (userUserName.value !== userToEdit.username.value) {
      const userUserNameExists =
        await this._userRepository.ensureUserNameAlreadyExists(userUserName)
      if (userUserNameExists)
        throw new UserUserNameAlreadyExistsError(
          '¡El nombre de usuario ya existe!'
        )
    }

    const userEmail = UserEmail.create(email)
    if (userEmail.value !== userToEdit.email.value) {
      const userEmailExists =
        await this._userRepository.ensureEmailAlreadyExist(userEmail)
      if (userEmailExists)
        throw new UserEmailAlreadyExistsError(
          '!El correo electrónico ya existe!'
        )
    }

    return await this._userRepository.edit(
      new User(
        userToEdit.id,
        userUserName,
        UserFirstName.create(firstName),
        UserLastName.create(lastName),
        UserGender.create(gender),
        UserAvatar.create(avatar),
        userEmail,
        userToEdit.password,
        UserRole.create(role),
        userToEdit.createdAt,
        UserUpdatedAt.create(getTemporalNow()),
        userToEdit.deletedAt
      )
    )
  }
}
