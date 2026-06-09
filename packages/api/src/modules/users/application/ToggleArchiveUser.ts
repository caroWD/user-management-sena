import type { IUserRepository } from '../domain/IUserRepository'
import { UserNotFoundError } from '../domain/UserErrors'
import { UserId } from '../domain/value-objects/UserId'

export class ToggleArchiveUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(id: string): Promise<void> {
    const userToToggle = await this._userRepository.findOne(UserId.create(id))
    if (!userToToggle) throw new UserNotFoundError('¡El usuario no existe!')

    return await this._userRepository.toggleArchive(userToToggle.id)
  }
}
