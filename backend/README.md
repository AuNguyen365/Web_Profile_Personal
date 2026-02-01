# Web Profile Backend - MVC Architecture

## Overview

This is a backend API for a personal web profile/CV application built with Express.js, TypeScript, and PostgreSQL using Prisma ORM.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: JWT
- **Validation**: Zod
- **Security**: Helmet, CORS, bcryptjs
- **Logging**: Morgan

## Project Structure

```
src/
├── config/              # Configuration files
│   ├── env.ts          # Environment variables
│   ├── database.ts     # Prisma client
│   └── constants.ts    # Application constants
├── controllers/         # Request handlers
├── services/           # Business logic
├── repositories/       # Database access layer
├── routes/             # API routes
├── middleware/         # Express middleware
├── validators/         # Data validation (Zod)
├── utils/              # Utility functions
├── types/              # TypeScript types
├── app.ts              # Express app setup
└── server.ts           # Server entry point
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env.local` and update values:

```bash
cp .env.example .env.local
```

Update `.env.local` with your database and JWT configuration.

### 3. Setup Database

```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (optional)
npm run prisma:push
```

### 4. Start Development Server

```bash
npm run dev
```

Server will start on `http://localhost:3001`

## API Endpoints

### Health Check
- `GET /api/health` - Server health check

### Profile
- `GET /api/profile` - Get user profile
- `POST /api/profile` - Create profile
- `PUT /api/profile` - Update profile
- `DELETE /api/profile` - Delete profile

### Skills
- `GET /api/skills` - Get user skills
- `POST /api/skills` - Create skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `GET /api/projects/user/my-projects` - Get user's projects
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Experiences
- `GET /api/experiences` - Get user experiences
- `POST /api/experiences` - Create experience
- `PUT /api/experiences/:id` - Update experience
- `DELETE /api/experiences/:id` - Delete experience

### Contact
- `POST /api/contact` - Create contact message (public)
- `GET /api/contact` - Get all messages (admin)
- `GET /api/contact/:id` - Get message by ID (admin)
- `DELETE /api/contact/:id` - Delete message (admin)

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error message",
  "statusCode": 400,
  "error": "Detailed error info (development only)"
}
```

## Building

```bash
npm run build
```

Compiled code will be in `dist/` directory.

## Production

```bash
npm start
```

## Database Schema

See `prisma/schema.prisma` for the complete database schema.

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit PR

## License

MIT
