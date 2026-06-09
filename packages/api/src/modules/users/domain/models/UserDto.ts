import type { Gender } from '../value-objects/UserGender'
import type { Role } from '../value-objects/UserRole'

export class UserDto {
  id: string
  username: string
  firstName: string
  lastName: string
  fullName: string
  gender: Gender
  avatar: string | null
  email: string
  role: Role
  createdAt: string
  updatedAt: string
  deletedAt: string | null

  constructor(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    fullName: string,
    gender: Gender,
    avatar: string | null,
    email: string,
    role: Role,
    createdAt: string,
    updatedAt: string,
    deletedAt: string | null
  ) {
    this.id = id
    this.username = username
    this.firstName = firstName
    this.lastName = lastName
    this.fullName = fullName
    this.gender = gender
    this.avatar = avatar
    this.email = email
    this.role = role
    this.createdAt = createdAt
    this.updatedAt = updatedAt
    this.deletedAt = deletedAt
  }
}
