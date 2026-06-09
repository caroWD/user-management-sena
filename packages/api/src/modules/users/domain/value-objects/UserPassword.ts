import { DomainError } from '../../../primitives/domain/DomainError'

export class UserPassword {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserPassword {
    if (value === null)
      throw new DomainError('La Contraseña no puede ser nula.')

    if (typeof value !== 'string')
      throw new DomainError('La Contraseña debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new DomainError(
        'La Contraseña no puede ser una cadena de caracteres vacía.'
      )

    if (/\s+/g.test(value))
      throw new DomainError(
        'La Contraseña no puede contener espacios en blanco.'
      )

    if (!/^(?=.*[a-z]).+$/.test(value))
      throw new DomainError(
        'La Contraseña debe contener al menos un letra minúscula.'
      )

    if (!/^(?=.*[A-Z]).+$/.test(value))
      throw new DomainError(
        'La Contraseña debe contener al menos una letra mayúscula.'
      )

    if (!/^(?=.*[0-9]).+$/.test(value))
      throw new DomainError('La Contraseña debe contener al menos un número.')

    if (!/^(?=.*\d)(?=.*[$@$!%*?&/])([A-Za-z\d$@$!%*?&/]|[^ ]).+$/.test(value))
      throw new DomainError(
        'La Contraseña debe contener al menos uno de los siguientes caracteres especiales: "$@$!%*?&/".'
      )

    if (!/^.{8,}$/.test(value))
      throw new DomainError(
        'La Contraseña debe tener mínimo 8 caracteres de longitud.'
      )

    return new UserPassword(value)
  }
}
