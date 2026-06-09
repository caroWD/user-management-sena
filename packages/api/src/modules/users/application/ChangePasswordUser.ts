import type { IUserRepository } from '../domain/IUserRepository'
import { UserNotFoundError } from '../domain/UserErrors'
import { UserId } from '../domain/value-objects/UserId'
import { UserPassword } from '../domain/value-objects/UserPassword'

export class ChangePasswordUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(
    id: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const userToEdit = await this._userRepository.findOne(UserId.create(id))
    if (!userToEdit) throw new UserNotFoundError('¡El usuario no existe!')

    return await this._userRepository.changePassword(
      userToEdit.id,
      UserPassword.create(currentPassword),
      UserPassword.create(newPassword)
    )
  }
}
