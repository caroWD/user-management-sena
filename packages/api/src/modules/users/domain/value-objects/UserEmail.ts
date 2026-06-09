import { DomainError } from '../../../primitives/domain/DomainError'

export class UserEmail {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserEmail {
    if (value === null)
      throw new DomainError('El Correo Electrónico no puede ser nulo.')

    if (typeof value !== 'string')
      throw new DomainError(
        'El Correo Electrónico debe ser una cadena de caracteres.'
      )

    if (!value.trim().length)
      throw new DomainError(
        'El Correo Electrónico no puede ser una cadena de caracteres vacía.'
      )

    if (/\s+/g.test(value))
      throw new DomainError(
        'El Correo Electrónico no puede contener espacios en blanco.'
      )

    if (
      !/^(?!\.)(?!.*\.\.)([a-z0-9_'+\-.]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i.test(
        value
      )
    )
      throw new DomainError(
        'El Correo Electrónico debe tener el siguiente formato: example@domain.com'
      )

    return new UserEmail(value)
  }
}
