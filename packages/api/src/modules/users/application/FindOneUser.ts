import type { IUserRepository } from '../domain/IUserRepository'
import type { User } from '../domain/models/User'
import { UserNotFoundError } from '../domain/UserErrors'
import { UserId } from '../domain/value-objects/UserId'

export class FindOneUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(id: string): Promise<User> {
    const userFinded = await this._userRepository.findOne(UserId.create(id))
    if (!userFinded) throw new UserNotFoundError('¡El usuario no existe!')

    return userFinded
  }
}
