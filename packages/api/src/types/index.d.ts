import 'express-session'
import type { JWTPayload } from 'jose'

declare module 'express-session' {
  interface SessionData {
    user: JWTPayload | null
  }
}
