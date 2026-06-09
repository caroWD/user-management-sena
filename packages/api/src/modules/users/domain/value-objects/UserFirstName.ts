import { DomainError } from '../../../primitives/domain/DomainError'

export class UserFirstName {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserFirstName {
    if (value === null) throw new DomainError('El Nombre no puede ser nulo.')

    if (typeof value !== 'string')
      throw new DomainError('El Nombre debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new DomainError(
        'El Nombre no puede ser una cadena de caracteres vacía.'
      )

    if (value.trim().length < 3)
      throw new DomainError(
        'El Nombre debe contener mínimo 3 caracteres de longitud.'
      )

    if (value.trim().length > 100)
      throw new DomainError(
        'El Nombre no puede contener más de 100 caracteres de longitud.'
      )

    return new UserFirstName(value.trim())
  }
}
