import type { IUserRepository } from '../domain/IUserRepository'
import type { User } from '../domain/models/User'

export class FindAllUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(): Promise<User[]> {
    return await this._userRepository.findAll()
  }
}
