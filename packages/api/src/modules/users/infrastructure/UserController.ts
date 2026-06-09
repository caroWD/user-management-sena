import type { NextFunction, Request, Response } from 'express'
import {
  userAddRequestSchema,
  userChangePasswordRequestSchme,
  userEditRequestSchema,
  userLoginRequestSchema,
  type UserAddRequest,
  type UserChangePasswordRequest,
  type UserEditRequest,
  type UserLoginRequest,
} from './services/user-schema'
import {
  idRequestSchema,
  type IdRequest,
} from '../../primitives/infrastructure/primitive-schema'
import {
  type AuthResponse,
  type BasicResponse,
} from '../../primitives/domain/primitive.types'
import {
  UnauthorizedUserError,
  UserEmailAlreadyExistsError,
  UserNotFoundError,
  UserUserNameAlreadyExistsError,
} from '../domain/UserErrors'
import { serviceContainer } from '../../../shared/serviceContainer'
import type { UserDto } from '../domain/models/UserDto'
import type { UserBasicDto } from '../domain/models/UserBasicDto'
import { SignJWT } from 'jose'
import {
  JWT_ALG,
  JWT_CLAIMS,
  JWT_ISSUER,
  JWT_SECRET,
  NODE_ENV,
} from '../../../config/config'

export class UserController {
  async add(
    req: Request<UserAddRequest>,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session

      const {
        id,
        username,
        firstName,
        lastName,
        gender,
        avatar,
        email,
        password,
        role,
      } = await userAddRequestSchema.parseAsync(req.body)

      if (!user && role && role !== 'regular')
        throw new UnauthorizedUserError('Usuario no autorizado.')

      await serviceContainer.user.add(
        id,
        username,
        firstName,
        lastName,
        avatar,
        email,
        password,
        gender,
        role
      )

      res
        .status(201)
        .json({ message: '¡Usuario agregado correctamente!', status: true })
    } catch (error) {
      if (
        error instanceof UserEmailAlreadyExistsError ||
        error instanceof UserUserNameAlreadyExistsError
      )
        res.status(422).json({ message: error.message, status: false })

      if (error instanceof UnauthorizedUserError)
        res.status(401).json({ message: error.message, status: false })

      next(error)
    }
  }

  async edit(
    req: Request<UserEditRequest>,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      const { id, username, firstName, lastName, gender, avatar, email, role } =
        await userEditRequestSchema.parseAsync(req.body)

      if (!user['admin'] && role && role !== 'regular')
        throw new UnauthorizedUserError('Usuario no autorizado.')

      await serviceContainer.user.edit(
        id,
        username,
        firstName,
        lastName,
        avatar,
        email,
        gender,
        role
      )

      res
        .status(200)
        .json({ message: '¡Usuario actualizado correctamente!', status: true })
    } catch (error) {
      if (error instanceof UserNotFoundError)
        res.status(404).json({ message: error.message, status: false })

      if (
        error instanceof UserEmailAlreadyExistsError ||
        error instanceof UserUserNameAlreadyExistsError
      )
        res.status(422).json({ message: error.message, status: false })

      next(error)
    }
  }

  async changePassword(
    req: Request<UserChangePasswordRequest>,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      const { id, currentPassword, newPassword } =
        await userChangePasswordRequestSchme.parseAsync(req.body)

      if (user['id'] !== id)
        throw new UnauthorizedUserError('Usuario no autorizado')

      await serviceContainer.user.changePassword(
        id,
        currentPassword,
        newPassword
      )

      res
        .status(200)
        .json({ message: '¡Usuario actualizado correctamente!', status: true })
    } catch (error) {
      if (error instanceof UserNotFoundError)
        res.status(404).json({ message: error.message, status: false })

      if (error instanceof UnauthorizedUserError)
        res.status(401).json({ message: error.message, status: false })

      next(error)
    }
  }

  async toggleArchive(
    req: Request<IdRequest>,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      const { id } = await idRequestSchema.parseAsync(req.body)

      if (user['id'] !== id)
        throw new UnauthorizedUserError('Usuario no autorizado')

      await serviceContainer.user.toggleArchive(id)

      res
        .status(200)
        .json({ message: '¡Usuario actualizado correctamente!', status: true })
    } catch (error) {
      if (error instanceof UserNotFoundError)
        res.status(404).json({ message: error.message, status: false })

      next(error)
    }
  }

  async remove(
    req: Request<IdRequest>,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user || !user['admin'])
        throw new UnauthorizedUserError('Usuario no autorizado')

      const { id } = await idRequestSchema.parseAsync(req.body)

      await serviceContainer.user.remove(id)

      res
        .status(200)
        .json({ message: '¡Usuario eliminado correctamente!', status: true })
    } catch (error) {
      if (error instanceof UserNotFoundError)
        res.status(404).json({ message: error.message, status: false })

      next(error)
    }
  }

  async findAll(
    req: Request,
    res: Response<UserDto[] | UserBasicDto[] | BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      const users = await serviceContainer.user.findAll(
        !user['admin'] as boolean
      )

      res.status(200).json(users)
    } catch (error) {
      if (error instanceof UnauthorizedUserError)
        res.status(401).json({ message: error.message, status: false })

      next(error)
    }
  }

  async findOne(
    req: Request<IdRequest>,
    res: Response<UserBasicDto | UserDto | BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      const { id } = await idRequestSchema.parseAsync(req.params)

      const userFinded = await serviceContainer.user.findOne(
        id,
        !user['admin'] as boolean
      )

      res.status(200).json(userFinded)
    } catch (error) {
      if (error instanceof UnauthorizedUserError)
        res.status(401).json({ message: error.message, status: false })

      if (error instanceof UserNotFoundError)
        res.status(404).json({ message: error.message, status: false })

      next(error)
    }
  }

  async auth(
    req: Request<UserLoginRequest>,
    res: Response<AuthResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { email, password } = await userLoginRequestSchema.parseAsync(
        req.body
      )

      const user = await serviceContainer.user.auth(email, password)

      const accessToken = await new SignJWT({
        [JWT_CLAIMS]: true,
        id: user.id,
        username: user.username,
        fullname: user.fullName,
        gender: user.gender,
        email: user.email,
        admin: user.role === 'admin' ? true : false,
      })
        .setProtectedHeader({ alg: JWT_ALG })
        .setIssuedAt()
        .setIssuer(JWT_ISSUER)
        .setAudience(user.id.toString())
        .setExpirationTime('2h')
        .sign(new TextEncoder().encode(JWT_SECRET))

      const refreshToken = await new SignJWT({
        [JWT_CLAIMS]: true,
        id: user.id,
        username: user.username,
        fullname: user.fullName,
        gender: user.gender,
        email: user.email,
        admin: user.role === 'admin' ? true : false,
      })
        .setProtectedHeader({ alg: JWT_ALG })
        .setIssuedAt()
        .setIssuer(JWT_ISSUER)
        .setAudience(user.id.toString())
        .setExpirationTime('7d')
        .sign(new TextEncoder().encode(JWT_SECRET))

      res
        .status(200)
        .cookie('access_token', accessToken, {
          httpOnly: true,
          secure: NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 2000 * 60 * 60,
        })
        .json({
          message: '¡Usuario autorizado!',
          status: true,
          tokens: {
            accessToken,
            refreshToken,
          },
          user: {
            id: user.id,
            username: user.username,
            fullname: user.fullName,
            avatar: user.avatar,
            email: user.email,
            admin: user.role === 'admin' ? true : false,
          },
        })
    } catch (error) {
      if (error instanceof UserNotFoundError)
        res.status(404).json({
          message: error.message,
          status: false,
          tokens: null,
          user: null,
        })

      if (error instanceof UnauthorizedUserError)
        res.status(401).json({
          message: error.message,
          status: false,
          tokens: null,
          user: null,
        })

      next(error)
    }
  }

  async logout(
    req: Request,
    res: Response<BasicResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { user } = req.session
      if (!user) throw new UnauthorizedUserError('Usuario no autorizado')

      res
        .clearCookie('access_token')
        .json({ message: 'Sesión cerrada correctamente', status: true })
    } catch (error) {
      if (error instanceof UnauthorizedUserError)
        res.status(401).json({ message: error.message, status: false })

      next(error)
    }
  }
}
