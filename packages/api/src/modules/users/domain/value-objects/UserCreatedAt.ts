import { Temporal } from 'temporal-polyfill'
import {
  compareTemporal,
  getTemporalNow,
} from '../../../../helpers/tempotal-helper'
import { DomainError } from '../../../primitives/domain/DomainError'

export class UserCreatedAt {
  value: Temporal.PlainDateTime

  private constructor(value: Temporal.PlainDateTime) {
    this.value = value
  }

  public static create(value: Temporal.PlainDateTime): UserCreatedAt {
    if (value === null)
      throw new DomainError('La Fecha de Creación no puede ser nula.')

    if (!(value instanceof Temporal.PlainDateTime))
      throw new DomainError(
        'La Fecha de Creación debe ser un objeto <<Temporal.PlainDateTime>>.'
      )

    if (!compareTemporal(value, getTemporalNow()))
      throw new DomainError(
        'La Fecha de Creación no se puede definir en el futuro.'
      )

    return new UserCreatedAt(value)
  }
}
