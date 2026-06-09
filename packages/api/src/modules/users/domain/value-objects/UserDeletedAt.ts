import { Temporal } from 'temporal-polyfill'
import {
  compareTemporal,
  getTemporalNow,
} from '../../../../helpers/tempotal-helper'
import { DomainError } from '../../../primitives/domain/DomainError'

export class UserDeletedAt {
  value: Temporal.PlainDateTime | null

  private constructor(value: Temporal.PlainDateTime | null) {
    this.value = value
  }

  public static create(value: Temporal.PlainDateTime | null): UserDeletedAt {
    if (value !== null) {
      if (!(value instanceof Temporal.PlainDateTime))
        throw new DomainError(
          'La Fecha de Eliminación debe ser un objeto <<Temporal.PlainDateTime>>.'
        )

      if (!compareTemporal(value, getTemporalNow()))
        throw new DomainError(
          'La Fecha de Eliminación no se puede definir en el futuro.'
        )
    }

    return new UserDeletedAt(value)
  }
}
