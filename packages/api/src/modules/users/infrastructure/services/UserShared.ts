import { compare } from 'bcryptjs'
import { AddUser } from '../../application/AddUser'
import { AuthUser } from '../../application/AuthUser'
import { ChangePasswordUser } from '../../application/ChangePasswordUser'
import { EditUser } from '../../application/EditUser'
import { FindAllUser } from '../../application/FindAllUser'
import { FindOneUser } from '../../application/FindOneUser'
import { RemoveUser } from '../../application/RemoveUser'
import { ToggleArchiveUser } from '../../application/ToggleArchiveUser'
import type { IUserRepository } from '../../domain/IUserRepository'
import type { UserAuthDto } from '../../domain/models/UserAuthDto'
import type { UserBasicDto } from '../../domain/models/UserBasicDto'
import type { UserDto } from '../../domain/models/UserDto'
import {
  UnauthorizedUserError,
  UserNotFoundError,
} from '../../domain/UserErrors'
import type { Role } from '../../domain/value-objects/UserRole'
import { UserMapper } from './UserMapper'
import type { Gender } from '../../domain/value-objects/UserGender'

export class UserShared {
  private readonly _add: AddUser
  private readonly _edit: EditUser
  private readonly _changePassword: ChangePasswordUser
  private readonly _toggleArchive: ToggleArchiveUser
  private readonly _remove: RemoveUser
  private readonly _findAll: FindAllUser
  private readonly _findOne: FindOneUser
  private readonly _auth: AuthUser

  constructor(userRepository: IUserRepository) {
    this._add = new AddUser(userRepository)
    this._edit = new EditUser(userRepository)
    this._changePassword = new ChangePasswordUser(userRepository)
    this._toggleArchive = new ToggleArchiveUser(userRepository)
    this._remove = new RemoveUser(userRepository)
    this._findAll = new FindAllUser(userRepository)
    this._findOne = new FindOneUser(userRepository)
    this._auth = new AuthUser(userRepository)
  }

  async add(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    avatar: string | null,
    email: string,
    password: string,
    gender?: Gender,
    role?: Role
  ): Promise<void> {
    return await this._add.handler(
      id,
      username,
      firstName,
      lastName,
      !gender ? 'non-binary' : gender,
      avatar,
      email,
      password,
      !role ? 'regular' : role
    )
  }

  async edit(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    avatar: string | null,
    email: string,
    gender?: Gender,
    role?: Role
  ): Promise<void> {
    return await this._edit.handler(
      id,
      username,
      firstName,
      lastName,
      !gender ? 'non-binary' : gender,
      avatar,
      email,
      !role ? 'regular' : role
    )
  }

  async changePassword(
    id: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    return await this._changePassword.handler(id, currentPassword, newPassword)
  }

  async toggleArchive(id: string): Promise<void> {
    return await this._toggleArchive.handler(id)
  }

  async remove(id: string): Promise<void> {
    return this._remove.handler(id)
  }

  async findAll(basic?: boolean): Promise<UserDto[] | UserBasicDto[]> {
    const users = await this._findAll.handler()

    return !users.length
      ? []
      : !basic
        ? await Promise.all(
            users.map(async (user) => await UserMapper.mapToUserDto(user))
          )
        : await Promise.all(
            users
              .filter((user) => user.deletedAt.value === null)
              .map(async (user) => await UserMapper.mapToUserBasicDto(user))
          )
  }

  async findOne(id: string, basic?: boolean): Promise<UserDto | UserBasicDto> {
    const user = await this._findOne.handler(id)

    if (!basic) return await UserMapper.mapToUserDto(user)

    if (user.deletedAt.value !== null)
      throw new UserNotFoundError(
        '¡Usuario archivado! Contácta al administrador.'
      )

    return await UserMapper.mapToUserBasicDto(user)
  }

  async auth(email: string, password: string): Promise<UserAuthDto> {
    const user = await this._auth.handler(email)

    if (!(await compare(password, user.password.value)))
      throw new UnauthorizedUserError('¡Usuario no autorizado!')

    return await UserMapper.mapToUserAuthDto(user)
  }
}
