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

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
