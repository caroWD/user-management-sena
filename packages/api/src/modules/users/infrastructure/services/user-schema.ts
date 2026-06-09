import * as z from 'zod'
import { idRequestSchema } from '../../../primitives/infrastructure/primitive-schema'

const passwordSchema = z
  .string({ error: 'La Contraseña debe ser una cadena de caracteres.' })
  .refine((password) => !/\s+/g.test(password), {
    error: 'La Contraseña no puede contener espacios en blanco.',
  })
  .regex(/^(?=.*[a-z]).+$/, {
    error: 'La Contraseña debe contener mínimo una letra minúscula.',
  })
  .regex(/^(?=.*[A-Z]).+$/, {
    error: 'La Contraseña debe contener mínimo una letra mayúscula.',
  })
  .regex(/^(?=.*[0-9]).+$/, {
    error: 'La Contraseña debe contener mínimo un número.',
  })
  .regex(/^(?=.*\d)(?=.*[$@$!%*?&/])([A-Za-z\d$@$!%*?&/]|[^ ]).+$/, {
    error:
      'La Contraseña debe contener mínimo uno de los siguientes caracteres especiales: "$@$!%*?&/".',
  })
  .min(8, {
    error: 'La Contraseña debe contener mínimo 8 caracteres de longitud.',
  })
  .max(22, {
    error: 'La Contraseña debe contener máximo 22 caracteres de longitud.',
  })

export const userEditRequestSchema = idRequestSchema.extend({
  username: z
    .string({
      error: 'El Nombre de usuario debe ser una cadena de caracteres.',
    })
    .min(5, {
      error:
        'El Nombre de usuario debe contener mínimo 5 caracteres de longitud.',
    })
    .max(30, {
      error:
        'El Nombre de usuario debe contener máximo 30 caracteres de longitud.',
    }),
  firstName: z
    .string({ error: 'El Nombre debe ser una cadena de caracteres.' })
    .min(3, { error: 'El Nombre debe tener mínimo 3 caracteres de longitud.' })
    .max(100, {
      error: 'El Nombre debe tener máximo 100 caracteres de longitud.',
    }),
  lastName: z
    .string({
      error: 'El Apellido debe ser una cadena de caracteres.',
    })
    .min(3, {
      error: 'El Apellido debe contener mínimo 3 caracteres de longitud.',
    })
    .max(100, {
      error: 'El Apellido debe tener máximo 100 caracteres de longitud.',
    }),
  gender: z
    .enum(['male', 'female', 'non-binary'], {
      error: 'El Genero debe ser "male", "female" o "non-binary".',
    })
    .optional(),
  avatar: z
    .url({ error: 'El Avatar debe tener el formato de URL.' })
    .nullable(),
  email: z.email({
    error: 'El Correo Electrónico debe tener el formato: nombre@dominio.com',
  }),
  role: z
    .enum(['admin', 'suport', 'regular'], {
      error: 'El Rol debe ser "admin", "suport" o "regular".',
    })
    .optional(),
})

export type UserEditRequest = z.infer<typeof userEditRequestSchema>

export const userAddRequestSchema = userEditRequestSchema.extend({
  password: passwordSchema,
})

export type UserAddRequest = z.infer<typeof userAddRequestSchema>

export const userChangePasswordRequestSchme = idRequestSchema.extend({
  currentPassword: passwordSchema,
  newPassword: passwordSchema,
})

export type UserChangePasswordRequest = z.infer<
  typeof userChangePasswordRequestSchme
>

export const userLoginRequestSchema = userAddRequestSchema.pick({
  email: true,
  password: true,
})

export type UserLoginRequest = z.infer<typeof userLoginRequestSchema>
