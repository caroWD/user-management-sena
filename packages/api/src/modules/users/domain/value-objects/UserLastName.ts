import { DomainError } from '../../../primitives/domain/DomainError'

export class UserLastName {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserLastName {
    if (value === null) throw new DomainError('El Apellido no puede ser nulo.')

    if (typeof value !== 'string')
      throw new DomainError('El Apellido debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new DomainError(
        'El Apellido no puede ser una cadena de caracteres vacía.'
      )

    if (value.trim().length < 3)
      throw new DomainError(
        'El Apellido debe contener mínimo 3 caracteres de longitud.'
      )

    if (value.trim().length > 100)
      throw new DomainError(
        'El Apellido no puede contener más de 100 caracteres de longitud.'
      )

    return new UserLastName(value)
  }
}
