export type Tokens = {
  accessToken: string
  refreshToken: string
}

export type UserAuth = {
  id: string
  username: string
  fullname: string
  email: string
  avatar: string | null
  admin: boolean
}

export type AuthResponse = {
  message: string
  status: boolean
  tokens: Tokens | null
  user: UserAuth | null
}

export type BasicResponse = Omit<AuthResponse, 'tokens' | 'user'>
