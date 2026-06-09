import type { IUserRepository } from '../domain/IUserRepository'
import type { User } from '../domain/models/User'
import { UnauthorizedUserError } from '../domain/UserErrors'
import { UserEmail } from '../domain/value-objects/UserEmail'

export class AuthUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(email: string): Promise<User> {
    const userAuth = await this._userRepository.auth(UserEmail.create(email))
    if (!userAuth) throw new UnauthorizedUserError('!Usuario no autorizado!')

    return userAuth
  }
}
