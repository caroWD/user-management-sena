import type { IUserRepository } from '../domain/IUserRepository'
import { UserNotFoundError } from '../domain/UserErrors'
import { UserId } from '../domain/value-objects/UserId'

export class RemoveUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(id: string): Promise<void> {
    const userToRemove = await this._userRepository.findOne(UserId.create(id))
    if (!userToRemove) throw new UserNotFoundError('¡El usuario no existe!')

    return await this._userRepository.remove(userToRemove.id)
  }
}
