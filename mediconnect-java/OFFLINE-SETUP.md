# MediConnect - Offline Setup Guide

This package includes ALL dependencies (node_modules) so you can run the project without internet connection.

## Quick Start (Offline Ready)

### Prerequisites
- Java 17 or higher (for backend)
- Node.js 18+ (for frontend)
- PostgreSQL (or use H2 database for testing)

### 1. Frontend Setup (No Internet Required)
```bash
cd mediconnect-java/frontend
npm run dev
```

### 2. Backend Setup (No Internet Required if using H2)
```bash
cd mediconnect-java/backend
./mvnw spring-boot:run
```

## What's Included

### ✅ All Dependencies Bundled
- **frontend/node_modules/** - Complete React dependencies
- **backend/.m2/** - Maven dependencies (if packaged)
- **No internet required** for npm install

### ✅ Ready-to-Run Files
- All source code (14 Java files, 12 JSX files)
- Configuration files
- Database setup scripts
- Documentation

## Database Options

### Option 1: H2 Database (No Setup Required)
- Embedded database included
- No installation needed
- Perfect for development/testing

### Option 2: PostgreSQL (Production Ready)
- Install PostgreSQL locally
- Update `application.properties` with your database URL
- Create database: `mediconnect`

## Run Commands

### Development Mode
```bash
# Start both services
cd mediconnect-java
npm run dev          # Frontend on http://localhost:3000
cd backend && ./mvnw spring-boot:run  # Backend on http://localhost:8080
```

### Production Build
```bash
# Build frontend
cd frontend && npm run build

# Package backend
cd backend && ./mvnw clean package

# Run JAR file
java -jar backend/target/mediconnect-*.jar
```

## Project Structure
```
mediconnect-java/
├── backend/                 # Spring Boot API
│   ├── src/main/java/      # Java source files
│   ├── src/main/resources/ # Configuration
│   └── pom.xml             # Maven dependencies
├── frontend/               # React Application
│   ├── src/                # JSX source files
│   ├── node_modules/       # ALL NPM DEPENDENCIES INCLUDED
│   └── package.json        # Package configuration
├── README.md               # Comprehensive documentation
├── SETUP.md                # Quick start guide
└── OFFLINE-SETUP.md        # This file
```

## Offline Features
- ✅ No `npm install` required
- ✅ No Maven downloads needed (if .m2 included)
- ✅ Complete source code included
- ✅ Ready-to-run demo
- ✅ Full documentation

## URLs After Starting
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **Database Console** (H2): http://localhost:8080/h2-console

## Troubleshooting

### If Frontend Won't Start
```bash
cd frontend
node --version  # Check Node.js version (need 18+)
npm run dev     # Should work without internet
```

### If Backend Won't Start
```bash
cd backend
java --version  # Check Java version (need 17+)
./mvnw spring-boot:run
```

### Database Issues
- H2: Check console at http://localhost:8080/h2-console
- PostgreSQL: Verify service is running and credentials are correct

This offline package ensures you can develop and run the complete MediConnect application without any internet connection!