import { DomainError } from '../../../primitives/domain/DomainError'

export class UserUserName {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserUserName {
    if (value === null)
      throw new DomainError('El nombre de usuario no puede ser nulo.')

    if (typeof value !== 'string')
      throw new DomainError(
        'El nombre de usuario debe ser una cadena de caracteres.'
      )

    if (!value.trim().length)
      throw new DomainError('El nombre de usuario no puede estar vacío.')

    if (/\s+/g.test(value))
      throw new DomainError(
        'El nombre de usuario no puede contener espacios en blanco.'
      )

    if (value.trim().at(0) !== '@')
      throw new DomainError('El nombre de usuario debe iniciar con un <<@>>.')

    if (value.trim().length < 5)
      throw new DomainError(
        'El nombre de usuario debe contener mínimo 5 caracteres de longitud.'
      )

    if (value.trim().length > 30)
      throw new DomainError(
        'El nombre de usuario debe contener máximo 30 caracteres de longitud.'
      )

    return new UserUserName(value)
  }
}
