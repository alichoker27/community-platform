# DevCommunity Platform

A full-stack developer community platform built with Next.js 14, MongoDB, and NextAuth.js.

## Features

- GitHub OAuth authentication
- Create, edit, and delete posts
- User profiles with customizable info
- Tags and categorization
- Responsive design

## Tech Stack

- **Frontend:** Next.js 14, TypeScript, TailwindCSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose
- **Authentication:** NextAuth.js v5 with GitHub OAuth

## Live Demo

[Add your Vercel URL here after deployment]

## Local Development

1. Clone the repository
2. Install dependencies: `npm install`
3. Create `.env.local` with required variables
4. Run development server: `npm run dev`

## Environment Variables

Required variables:

- `MONGODB_URI`
- `AUTH_SECRET`
- `AUTH_GITHUB_ID`
- `AUTH_GITHUB_SECRET`
- `NEXTAUTH_URL`
