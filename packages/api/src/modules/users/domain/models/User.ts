import type { UserCreatedAt } from '../value-objects/UserCreatedAt'
import type { UserDeletedAt } from '../value-objects/UserDeletedAt'
import type { UserEmail } from '../value-objects/UserEmail'
import type { UserId } from '../value-objects/UserId'
import type { UserFirstName } from '../value-objects/UserFirstName'
import type { UserPassword } from '../value-objects/UserPassword'
import type { UserRole } from '../value-objects/UserRole'
import type { UserUpdatedAt } from '../value-objects/UserUpdatedAt'
import type { UserUserName } from '../value-objects/UserUserName'
import type { UserLastName } from '../value-objects/UserLastName'
import type { UserGender } from '../value-objects/UserGender'
import type { UserAvatar } from '../value-objects/UserAvatar'

export class User {
  private _id: UserId
  private _username: UserUserName
  private _firstName: UserFirstName
  private _lastName: UserLastName
  private _fullName: string
  private _gender: UserGender
  private _avatar: UserAvatar
  private _email: UserEmail
  private _password: UserPassword
  private _role: UserRole
  private _createdAt: UserCreatedAt
  private _updatedAt: UserUpdatedAt
  private _deletedAt: UserDeletedAt

  constructor(
    id: UserId,
    username: UserUserName,
    firstName: UserFirstName,
    lastName: UserLastName,
    gender: UserGender,
    avatar: UserAvatar,
    email: UserEmail,
    password: UserPassword,
    role: UserRole,
    createdAt: UserCreatedAt,
    updatedAt: UserUpdatedAt,
    deletedAt: UserDeletedAt
  ) {
    this._id = id
    this._username = username
    this._firstName = firstName
    this._lastName = lastName
    this._fullName = `${firstName.value} ${lastName.value}`
    this._gender = gender
    this._avatar = avatar
    this._email = email
    this._password = password
    this._role = role
    this._createdAt = createdAt
    this._updatedAt = updatedAt
    this._deletedAt = deletedAt
  }

  get id(): UserId {
    return this._id
  }

  get username(): UserUserName {
    return this._username
  }

  get firstName(): UserFirstName {
    return this._firstName
  }

  get lastName(): UserLastName {
    return this._lastName
  }

  get fullName(): string {
    return this._fullName
  }

  get gender(): UserGender {
    return this._gender
  }

  get avatar(): UserAvatar {
    return this._avatar
  }

  get email(): UserEmail {
    return this._email
  }

  get password(): UserPassword {
    return this._password
  }

  get role(): UserRole {
    return this._role
  }

  get createdAt(): UserCreatedAt {
    return this._createdAt
  }

  get updatedAt(): UserUpdatedAt {
    return this._updatedAt
  }

  get deletedAt(): UserDeletedAt {
    return this._deletedAt
  }
}
