import type { Gender } from '../value-objects/UserGender'
import type { Role } from '../value-objects/UserRole'

export class UserAuthDto {
  id: string
  username: string
  fullName: string
  avatar: string | null
  gender: Gender
  email: string
  password: string
  role: Role

  constructor(
    id: string,
    username: string,
    fullName: string,
    avatar: string | null,
    gender: Gender,
    email: string,
    password: string,
    role: Role
  ) {
    this.id = id
    this.username = username
    this.fullName = fullName
    this.avatar = avatar
    this.gender = gender
    this.email = email
    this.password = password
    this.role = role
  }
}
