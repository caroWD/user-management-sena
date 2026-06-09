import { DomainError } from '../../../primitives/domain/DomainError'

export class UserId {
  value: string

  private constructor(value: string) {
    this.value = value
  }

  public static create(value: string): UserId {
    if (value === null) throw new DomainError('El Id no puede ser nulo.')

    if (typeof value !== 'string')
      throw new Error('El Id debe ser una cadena de caracteres.')

    if (!value.trim().length)
      throw new DomainError('El Id no puede estar vacía.')

    if (value.trim().length !== 36)
      throw new DomainError('El Id debe tener 36 caracteres de longitud.')

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        value
      )
    )
      throw new DomainError('El Id debe tener el formato de UUIDv7.')

    return new UserId(value)
  }
}
