# TenTwenty Login Project

A Next.js application with TypeScript, Tailwind CSS, and NextAuth.js for secure authentication.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **NextAuth.js** for authentication
- **JWT-based sessions** for secure token storage
- **Middleware protection** for authenticated routes
- **Responsive design** optimized for all devices

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Authentication

### Demo Credentials

- **Email:** admin@tentwenty.com
- **Password:** password123

### How it works

- Uses NextAuth.js with credentials provider
- JWT tokens for session management
- Middleware protection for `/dashboard` routes
- Secure token storage in HTTP-only cookies
- Automatic redirect to login for unauthenticated users

## Project Structure

```
tentwenty-login/
├── app/
│   ├── api/auth/[...nextauth]/route.ts  # NextAuth configuration
│   ├── dashboard/page.tsx               # Protected dashboard page
│   ├── login/page.tsx                   # Login page
│   ├── layout.tsx                       # Root layout with providers
│   ├── page.tsx                         # Home page (redirects to login)
│   └── providers.tsx                    # Session provider wrapper
├── types/
│   └── next-auth.d.ts                   # NextAuth TypeScript definitions
├── middleware.ts                        # Route protection middleware
└── .env.local                          # Environment variables
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

## Security Features

- JWT tokens with secure secret
- HTTP-only cookies for session storage
- Middleware-based route protection
- Automatic session validation
- CSRF protection via NextAuth.js

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Deployment

The application is ready for deployment on Vercel, Netlify, or any other Next.js-compatible platform.

Remember to set the appropriate environment variables in your production environment.
