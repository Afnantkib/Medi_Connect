# MediConnect - Doctor Appointment Booking System

## Overview

MediConnect is a full-stack web application for booking doctor appointments with separate portals for patients and doctors. The application uses a modern tech stack with React frontend, Express backend, PostgreSQL database via Neon, and Replit Auth for authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for the client-side application
- **Vite** as the build tool and development server
- **Wouter** for client-side routing
- **TanStack Query** for server state management and API calls
- **Shadcn/ui** components with Radix UI primitives for the UI layer
- **Tailwind CSS** for styling with a custom medical theme
- **React Hook Form** with Zod validation for form handling

### Backend Architecture
- **Express.js** server with TypeScript
- **RESTful API** design with `/api` prefix for all endpoints
- **Session-based authentication** using Replit Auth with OpenID Connect
- **PostgreSQL sessions** stored in database for persistence
- **Middleware pattern** for request logging and error handling

### Database Architecture
- **PostgreSQL** via Neon Database with connection pooling
- **Drizzle ORM** for type-safe database operations
- **Schema-first approach** with shared types between client and server
- **Relational data model** with proper foreign key constraints

## Key Components

### Authentication System
- **Replit Auth integration** with OpenID Connect protocol
- **Mandatory session storage** in PostgreSQL for Replit compatibility
- **User type differentiation** (patient vs doctor) stored in user profile
- **Protected routes** with authentication middleware

### User Management
- **Dual user types**: Patients and Doctors with separate registration flows
- **Profile management** with role-specific fields
- **User data stored across multiple tables**: users, patients, doctors

### Appointment System
- **Appointment booking** with doctor availability checking
- **Status tracking** (pending, confirmed, completed, cancelled)
- **Duration and reason tracking** for appointments
- **Relationship mapping** between patients, doctors, and appointments

### Data Models
- **Users**: Core authentication and profile data
- **Patients**: Medical history, emergency contacts, personal info
- **Doctors**: Specialties, qualifications, clinic details, fees
- **Appointments**: Booking details with patient-doctor relationships
- **Availability**: Doctor schedule management
- **Reviews**: Patient feedback system

## Data Flow

### Authentication Flow
1. User initiates login via `/api/login` endpoint
2. Replit Auth handles OpenID Connect flow
3. User session stored in PostgreSQL sessions table
4. User profile data retrieved and cached on frontend
5. Route protection based on authentication status and user type

### Appointment Booking Flow
1. Patient searches for doctors by specialty/location
2. Doctor availability displayed via availability slots
3. Patient selects time slot and submits booking request
4. Appointment created with "pending" status
5. Doctor can accept/reject appointment requests
6. Status updates propagated to both users via API

### Data Synchronization
- **Optimistic updates** on frontend with TanStack Query
- **Real-time data fetching** with automatic background refetching
- **Error boundary handling** for network failures
- **Form validation** both client and server-side using Zod schemas

## External Dependencies

### Core Infrastructure
- **Neon Database**: PostgreSQL hosting with connection pooling
- **Replit Auth**: Authentication service with OpenID Connect
- **Replit Platform**: Development and deployment environment

### Frontend Libraries
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **date-fns**: Date manipulation utilities
- **class-variance-authority**: Component variant styling

### Backend Libraries
- **Drizzle Kit**: Database migrations and schema management
- **connect-pg-simple**: PostgreSQL session store
- **memoizee**: Function memoization for performance

## Deployment Strategy

### Development Environment
- **Vite development server** with hot module replacement
- **Express server** running on Node.js with tsx for TypeScript execution
- **Database migrations** via Drizzle Kit with push commands
- **Environment variables** for database and authentication configuration

### Production Build
- **Vite production build** generating optimized static assets
- **esbuild bundling** for server-side code with ESM format
- **Static file serving** from Express server
- **Session persistence** via PostgreSQL for scalability

### Key Configuration
- **TypeScript paths** configured for clean imports (@, @shared aliases)
- **CORS and security** headers configured for Replit environment
- **Database connection** via environment variable with error handling
- **Build scripts** for development, production, and type checking

The application follows a modern full-stack architecture with strong typing throughout, proper separation of concerns, and scalable patterns for a medical appointment booking system.