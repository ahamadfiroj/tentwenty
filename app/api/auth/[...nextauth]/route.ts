import NextAuth, { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        try {
          await connectDB()

          const user = await User.findOne({ email: credentials?.email })

          if (user && await user.comparePassword(credentials?.password || '')) {
            return {
              id: user._id.toString(),
              email: user.email,
              name: user.name,
            }
          }

          // Fallback for demo credentials
          if (credentials?.email === 'admin@tentwenty.com' && credentials?.password === 'password123') {
            // Create demo user if doesn't exist
            let demoUser = await User.findOne({ email: 'admin@tentwenty.com' })
            if (!demoUser) {
              demoUser = new User({
                name: 'John Doe',
                email: 'admin@tentwenty.com',
                password: 'password123'
              })
              await demoUser.save()
            }
            return {
              id: demoUser._id.toString(),
              email: demoUser.email,
              name: demoUser.name,
            }
          }

          return null
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt' as const,
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
      }
      return session
    },
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }