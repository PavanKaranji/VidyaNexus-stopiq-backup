# Vidya Nexus Architecture

## Root Structure

- `/mobile` Flutter iOS/Android application
- `/web` React admin application
- `/backend` reserved integration layer for future non-Function server code
- `/functions` Firebase Cloud Functions
- `/dataconnect` Firebase Data Connect schema, operations, and seeds
- `/shared` cross-platform design tokens and shared reference material
- `/docs` project documentation

## Runtime Boundaries

- Authentication: Firebase Auth
- Data access: Firebase Data Connect against PostgreSQL
- Files: Firebase Storage
- Notifications: Firebase Cloud Messaging + Cloud Functions

## Cleanup Decisions

- Removed the legacy Prisma/Nest backend
- Removed the mobile mock/API compatibility stack
- Removed the web mock data page and Supabase-era migration material
- Standardized shared design tokens around the SaaS palette used by both web and mobile
