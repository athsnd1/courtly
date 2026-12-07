# Courtly

**Courtly** is a multi-tenant legal case management platform designed to help law firms organize their operations, manage cases, collaborate with their teams, and keep important legal information in one place.

It provides a centralized workspace for managing clients, cases, documents, tasks, hearings, and day-to-day law firm activities.

## Features

- **Case Management:** Create, organize, and track legal cases throughout their lifecycle.
- **Client Management:** Maintain client and party information associated with cases.
- **Organization Management:** Support multiple law firms with organization-based workspaces and access control.
- **Team Collaboration:** Manage team members and assign responsibilities.
- **Task Management:** Create, assign, track, and manage case-related tasks with deadlines.
- **Hearing Management:** Organize and keep track of scheduled court hearings.
- **Document Management:** Upload, store, and manage case-related documents.
- **Notes and Activities:** Keep records of important case updates and activities.
- **Notifications:** Receive updates about relevant activities and events.
- **Subscription Management:** Manage organization subscriptions and access to premium features.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- TanStack Query
- Clerk

### Backend

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM
- Clerk Authentication

### Infrastructure and Services

- Supabase Storage
- Redis
- BullMQ
- Server-Sent Events (SSE)
- Paystack
- Resend

## Architecture

Courtly uses a client-server architecture with independently deployed frontend and backend applications.

The frontend communicates with the backend through REST APIs, while the backend handles authentication, authorization, business logic, database operations, and background processing.

PostgreSQL serves as the primary database, Supabase Storage handles document storage, and Redis with BullMQ supports background job processing.

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- Redis
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd courtly
```

Install the dependencies for the frontend and backend separately.

```bash
cd frontend
npm install
```

```bash
cd backend
npm install
```

### Environment Variables

Configure the required environment variables for both applications.

These include credentials and configuration for:

- PostgreSQL database connection
- Clerk authentication
- Supabase
- Redis
- Paystack
- Resend

Refer to the respective environment configuration files for the required variables.

Never commit actual credentials, API keys, secrets, or production environment files to version control.

### Database Setup

From the backend directory, generate the Prisma client and apply database migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

### Running the Application

Start the backend development server:

```bash
npm run dev
```

Start the frontend development server from its directory:

```bash
npm run dev
```

The backend and frontend run as separate applications.

## Project Goals

Courtly aims to simplify legal practice management by reducing fragmented workflows and providing law firms with a structured environment for managing their cases, teams, clients, and operations.

## License

All rights reserved.

Courtly is proprietary software. Unauthorized copying, redistribution, or commercial use of this software is prohibited.
