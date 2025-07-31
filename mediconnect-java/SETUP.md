# Quick Setup Guide

## Project Structure
```
mediconnect-java/
├── backend/                          # Spring Boot API
│   ├── src/main/java/com/mediconnect/
│   │   ├── MediConnectApplication.java
│   │   ├── entity/                   # JPA Entities
│   │   │   ├── User.java
│   │   │   ├── Patient.java
│   │   │   ├── Doctor.java
│   │   │   └── Appointment.java
│   │   ├── repository/               # Data Access Layer
│   │   │   ├── UserRepository.java
│   │   │   ├── PatientRepository.java
│   │   │   ├── DoctorRepository.java
│   │   │   └── AppointmentRepository.java
│   │   ├── service/                  # Business Logic
│   │   │   ├── UserService.java
│   │   │   └── AppointmentService.java
│   │   ├── controller/               # REST Controllers
│   │   │   ├── UserController.java
│   │   │   └── AppointmentController.java
│   │   └── config/                   # Configuration
│   │       └── CorsConfig.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml                       # Maven dependencies
├── frontend/                         # React Application
│   ├── src/
│   │   ├── components/ui/            # Reusable UI Components
│   │   │   ├── button.jsx
│   │   │   ├── input.jsx
│   │   │   ├── label.jsx
│   │   │   ├── dialog.jsx
│   │   │   ├── checkbox.jsx
│   │   │   └── card.jsx
│   │   ├── pages/                    # Application Pages
│   │   │   ├── Landing.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── DoctorDashboard.jsx
│   │   │   ├── PatientRegistration.jsx
│   │   │   ├── DoctorRegistration.jsx
│   │   │   └── NotFound.jsx
│   │   ├── lib/                      # Utilities
│   │   │   ├── utils.js
│   │   │   └── api.js
│   │   ├── App.jsx                   # Main App Component
│   │   ├── main.jsx                  # React Entry Point
│   │   └── index.css                 # Global Styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── README.md                         # Comprehensive documentation
├── package.json                      # Root package with scripts
└── .gitignore
```

## Quick Start Commands

### Option 1: Start Both Services Together
```bash
cd mediconnect-java
npm install          # Installs concurrently for parallel execution
npm run dev          # Starts both backend and frontend
```

### Option 2: Start Services Separately

#### Backend (Terminal 1)
```bash
cd mediconnect-java/backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
```

#### Frontend (Terminal 2)  
```bash
cd mediconnect-java/frontend
npm install
npm run dev
# Runs on http://localhost:3000
```

## Database Setup

1. Create PostgreSQL database named `mediconnect`
2. Update `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/mediconnect
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

## Technology Stack Comparison

| Component | Original (TypeScript) | New (Java + JS) |
|-----------|----------------------|-----------------|
| Backend | Express.js + TypeScript | Spring Boot + Java |
| Database ORM | Drizzle ORM | JPA/Hibernate |
| Frontend | React + TypeScript | React + JavaScript |
| Routing | Wouter | React Router DOM |
| HTTP Client | TanStack Query | Axios |
| Build Tool | Vite (both) | Maven + Vite |
| Styling | Tailwind CSS (same) | Tailwind CSS (same) |
| UI Components | Radix UI (same) | Radix UI (same) |

## Key Differences

### Backend Architecture
- **Java Spring Boot**: Industry-standard enterprise Java framework
- **JPA/Hibernate**: Robust ORM with strong typing and relationship management
- **Maven**: Mature dependency management and build system
- **RESTful APIs**: Standard Spring MVC controllers with automatic JSON serialization

### Frontend Simplicity
- **JavaScript**: Removed TypeScript complexity while maintaining modern ES6+ features
- **React Router**: Standard React routing solution
- **Axios**: Simple HTTP client with interceptors and request/response handling
- **Vite**: Fast development server with proxy configuration for API calls

### Design Consistency
- **Identical UI/UX**: Same Tailwind CSS classes and component structure
- **Medical Theme**: Preserved blue color scheme and responsive design
- **Component Library**: Same Radix UI primitives for accessibility

## Development Workflow

1. **Start Development**: `npm run dev` (from root)
2. **Backend Changes**: Auto-reload via Spring Boot DevTools
3. **Frontend Changes**: Hot Module Replacement via Vite
4. **API Testing**: Backend available at `http://localhost:8080/api`
5. **Frontend Access**: Available at `http://localhost:3000`

The new Java+React version provides the same functionality with enterprise-grade backend technology while maintaining the modern, responsive frontend experience.