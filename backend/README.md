# Backend Layer

Vidya Nexus now uses Firebase Data Connect and Cloud Functions as the production backend surface.

## Responsibilities

- `/dataconnect` owns PostgreSQL schema, queries, mutations, and seeds
- `/functions` owns scheduled jobs, notification fan-out, and Firebase callable functions
- `/backend` is reserved for any future Node.js integration code that should not live in frontend apps or Cloud Functions

This folder intentionally stays light after retiring the legacy Prisma/Nest server.
