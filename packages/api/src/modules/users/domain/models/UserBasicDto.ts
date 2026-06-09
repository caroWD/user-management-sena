import type { Gender } from '../value-objects/UserGender'

export class UserBasicDto {
  id: string
  username: string
  firstName: string
  lastName: string
  fullName: string
  gender: Gender
  avatar: string | null
  email: string
  createdAt: string
  updatedAt: string

  constructor(
    id: string,
    username: string,
    firstName: string,
    lastName: string,
    fullName: string,
    gender: Gender,
    avatar: string | null,
    email: string,
    createdAt: string,
    updatedAt: string
  ) {
    this.id = id
    this.username = username
    this.firstName = firstName
    this.lastName = lastName
    this.fullName = fullName
    this.gender = gender
    this.avatar = avatar
    this.email = email
    this.createdAt = createdAt
    this.updatedAt = updatedAt
  }
}
