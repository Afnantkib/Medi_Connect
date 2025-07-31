# MediConnect - Doctor Appointment Booking Platform

A comprehensive full-stack web application for booking doctor appointments with separate portals for patients and doctors.

## Features

### Patient Portal
- User registration and profile management
- Search doctors by specialty, location, and availability
- Book and manage appointments
- View appointment history
- Rate and review doctors

### Doctor Portal
- Professional profile management
- Appointment request management
- Patient records access
- Availability scheduling
- Practice analytics dashboard

## Tech Stack

- **Frontend**: React 18 + TypeScript, Vite, Wouter, TanStack Query
- **Backend**: Express.js + TypeScript, Drizzle ORM
- **Database**: PostgreSQL via Neon
- **Authentication**: Replit Auth (OpenID Connect)
- **UI**: Tailwind CSS + Shadcn/ui components
- **Forms**: React Hook Form + Zod validation

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database
- Replit account (for authentication)

### Installation

1. Clone or download the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```
   DATABASE_URL=your_postgresql_connection_string
   SESSION_SECRET=your_session_secret
   REPLIT_DOMAINS=your_domain
   REPL_ID=your_repl_id
   ```

4. Push database schema:
   ```bash
   npm run db:push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## How to Download This Project

Since I cannot create zip files directly, here are your options to download this project:

### Option 1: Using Replit (Recommended)
1. Go to your Replit workspace
2. Click on the three dots menu (⋯) in the file explorer
3. Select "Download as zip"
4. This will download the entire project as a zip file

### Option 2: Using Git (if available)
1. Open the Shell in Replit
2. Run: `git init && git add . && git commit -m "Initial commit"`
3. Push to your GitHub repository or download using git

### Option 3: Manual File Copy
1. Create a new folder on your local machine
2. Copy each file manually from the Replit interface
3. Maintain the same folder structure

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility libraries
│   │   └── App.tsx        # Main app component
├── server/                # Express backend
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Database operations
│   ├── db.ts              # Database connection
│   └── replitAuth.ts      # Authentication setup
├── shared/                # Shared types and schemas
│   └── schema.ts          # Database schema and types
└── package.json           # Dependencies and scripts
```

## Key Features Implemented

✅ Complete authentication system with Replit Auth
✅ Database schema for users, patients, doctors, appointments
✅ Patient and doctor registration flows
✅ Responsive dashboards for both user types
✅ Doctor search and filtering
✅ Appointment booking system
✅ Medical-themed UI design
✅ Real-time data with TanStack Query
✅ Form validation with Zod schemas
✅ Type-safe API with TypeScript

## License

This project is open source and available under the MIT License.