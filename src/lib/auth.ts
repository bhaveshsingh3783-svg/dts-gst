import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Credentials from 'next-auth/providers/credentials'
import { createHash, timingSafeEqual } from 'node:crypto'
import { grantComplimentaryPremium, upsertUser } from './db'

const PREMIUM_ACCOUNT_EMAIL = process.env.PREMIUM_ACCOUNT_EMAIL?.trim().toLowerCase()
const PREMIUM_ACCOUNT_PASSWORD = process.env.PREMIUM_ACCOUNT_PASSWORD

function matchesPassword(input: unknown): boolean {
  if (typeof input !== 'string' || !PREMIUM_ACCOUNT_PASSWORD) return false

  const inputHash = createHash('sha256').update(input).digest()
  const passwordHash = createHash('sha256').update(PREMIUM_ACCOUNT_PASSWORD).digest()
  return timingSafeEqual(inputHash, passwordHash)
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
              params: {
                scope:
                  'openid email profile https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file',
                access_type: 'offline',
                prompt: 'consent',
              },
            },
          }),
        ]
      : []),
    Credentials({
      id: 'premium-login',
      name: 'Premium Account',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = (credentials?.email as string | undefined)?.trim().toLowerCase()
        if (!PREMIUM_ACCOUNT_EMAIL || email !== PREMIUM_ACCOUNT_EMAIL) return null
        if (!matchesPassword(credentials?.password)) return null

        return {
          id: `premium-${email}`,
          name: 'Bhavesh Singh',
          email,
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (user.email) {
        await upsertUser({
          email: user.email,
          name: user.name,
          google_id: account?.providerAccountId || 'premium-login',
        })

        if (
          PREMIUM_ACCOUNT_EMAIL &&
          user.email.trim().toLowerCase() === PREMIUM_ACCOUNT_EMAIL
        ) {
          await grantComplimentaryPremium(user.email, 'LIC-COMP-VEYO-2026')
        }
      }
      return true
    },
    async jwt({ token, account, user }) {
      if (account) {
        token.accessToken = account.access_token || 'mock_dev_access_token'
        token.refreshToken = account.refresh_token
        token.expiresAt = account.expires_at
      }
      if (user && !token.accessToken) {
        token.accessToken = 'mock_dev_access_token'
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string
      session.refreshToken = token.refreshToken as string
      session.expiresAt = token.expiresAt as number
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
})

declare module 'next-auth' {
  interface Session {
    accessToken?: string
    refreshToken?: string
    expiresAt?: number
  }
}
