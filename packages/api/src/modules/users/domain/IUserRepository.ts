import type { User } from './models/User'
import type { UserEmail } from './value-objects/UserEmail'
import type { UserId } from './value-objects/UserId'
import type { UserPassword } from './value-objects/UserPassword'
import type { UserUserName } from './value-objects/UserUserName'

export interface IUserRepository {
  add(user: User): Promise<void>

  edit(user: User): Promise<void>

  changePassword(
    id: UserId,
    currentPassword: UserPassword,
    newPassword: UserPassword
  ): Promise<void>

  toggleArchive(id: UserId): Promise<void>

  remove(id: UserId): Promise<void>

  findAll(): Promise<User[]>

  findOne(id: UserId): Promise<User | null>

  auth(email: UserEmail): Promise<User | null>

  ensureUserNameAlreadyExists(username: UserUserName): Promise<boolean>

  ensureEmailAlreadyExist(email: UserEmail): Promise<boolean>
}
