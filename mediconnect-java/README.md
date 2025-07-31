# MediConnect - Java Spring Boot & React Version

A comprehensive doctor appointment booking platform built with Java Spring Boot backend and React.js frontend.

## Architecture

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.2.0 with Java 17
- **Database**: PostgreSQL with JPA/Hibernate
- **API**: RESTful services with CORS support
- **Security**: Spring Security (basic setup)
- **Build Tool**: Maven

### Frontend (React)
- **Framework**: React 18 with JavaScript (ES6+)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom medical theme
- **UI Components**: Radix UI primitives
- **Routing**: React Router DOM
- **HTTP Client**: Axios

## Key Features

### User Management
- **Dual User Types**: Patients and Doctors with separate registration flows
- **Profile Management**: Role-specific fields and data
- **Authentication**: Simple form-based authentication (expandable)

### Appointment System
- **Booking System**: Patient appointment booking with doctor availability
- **Status Management**: Pending, confirmed, completed, cancelled states
- **Dashboard Views**: Separate dashboards for patients and doctors

### Database Schema
- **Users**: Core user information and authentication
- **Patients**: Patient-specific profile data
- **Doctors**: Doctor credentials, specialties, and practice information  
- **Appointments**: Booking details with patient-doctor relationships

## Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- PostgreSQL database
- Maven

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd mediconnect-java/backend
   ```

2. Configure database in `application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/mediconnect
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

3. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
   
   The backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd mediconnect-java/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   
   The frontend will start on `http://localhost:3000`

## API Endpoints

### Users
- `POST /api/users` - Create or update user
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/email/{email}` - Get user by email

### Appointments  
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/patient/{patientId}` - Get patient appointments
- `GET /api/appointments/doctor/{doctorId}` - Get doctor appointments
- `GET /api/appointments/{id}` - Get appointment by ID
- `PUT /api/appointments/{id}/status` - Update appointment status

## Development Features

### Design System
- **Medical Blue Theme**: Primary color `#2563eb` with light variant `#dbeafe`
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Component Library**: Reusable UI components with consistent styling
- **Accessibility**: ARIA-compliant components using Radix UI

### Code Organization
- **Separation of Concerns**: Clear separation between frontend and backend
- **Modular Structure**: Component-based frontend, service-oriented backend
- **Type Safety**: Consistent data models between frontend and backend
- **Error Handling**: Comprehensive error handling and validation

## Deployment

### Production Build

#### Backend
```bash
cd backend
./mvnw clean package
java -jar target/mediconnect-backend-0.0.1-SNAPSHOT.jar
```

#### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with your preferred web server
```

## Environment Variables

### Backend
- `DATABASE_URL` - PostgreSQL connection string
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password

### Frontend
- `VITE_API_BASE_URL` - Backend API URL (defaults to localhost:8080)

## Future Enhancements

- JWT-based authentication
- Real-time notifications
- Payment integration
- Advanced search and filtering
- Multi-language support
- Mobile application
- Telemedicine features