# Medical Appointment Scheduling System

## Project Overview
A comprehensive Node.js/Express backend system for managing medical appointments, doctor schedules, patient records, and medical history. The system implements role-based access control (RBAC) with separate functionalities for patients, doctors, and administrators.

## Features

### User Management
- **User Registration & Authentication**: Secure JWT-based authentication
- **Role-Based Access Control**: Different permissions for patients, doctors, and admins
- **Patient Management**: View, update, and delete patient profiles
- **Doctor Registration**: Admin-controlled doctor onboarding

### Appointment System
- **Book Appointments**: Patients can schedule appointments with available doctors
- **Appointment Confirmation**: Doctors can confirm pending appointments
- **Appointment Cancellation**: Cancel appointments with proper authorization
- **View Appointments**: Doctors can view their appointment schedules

### Schedule Management
- **Doctor Schedules**: Set and manage doctor availability
- **Schedule Viewing**: View all schedules for specific doctors
- **Time Slot Management**: Track available and booked time slots

### Medical Records
- **Create Medical Records**: Doctors can add medical records after appointments
- **Patient History**: Track patient medical history and treatments
- **Secure Access**: Role-based access to sensitive medical information

## Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **JWT**: JSON Web Tokens for session-based authentication
- **Bcrypt**: Password hashing

### Architecture Pattern
- **Repository Pattern**: Data access abstraction
- **Service Layer**: Business logic separation
- **Controller Layer**: Request handling
- **Middleware**: Authentication, authorization, validation, error handling


## API Endpoints

### Authentication Routes
```
POST /api/auth/register          - Register new user (patient)
POST /api/auth/login             - User login
```

### User Management Routes
```
GET  /api/users/getPatients      - Get all patients (Admin)
GET  /api/users/getDoctors       - Get all doctors
POST /api/users/insertDoctor     - Register new doctor (Admin)
PUT  /api/users/updatePatientInfo/:patientId  - Update patient info
DELETE /api/users/deletePatient/:patientId    - Delete patient (Admin)
```

### Appointment Routes
```
GET  /api/appointments/getDoctorAppointments/:dId  - Get doctor's appointments
POST /api/appointments/insertAppointment           - Book new appointment
PUT  /api/appointments/confirmAppointment/:aId     - Confirm appointment
PUT  /api/appointments/cancelAppointment/:aId      - Cancel appointment
```

### Schedule Routes
```
POST /api/schedules/insertSchedule/:dId       - Set doctor schedule
GET  /api/schedules/getSchedulesById/:dId     - Get doctor schedules
```

### Medical Record Routes
```
POST /api/medical-records/insertMedRecord     - Create medical record
```

## Role-Based Permissions

### Patient Permissions
- `book_appointment` - Book appointments with doctors
- `update_patient_profile` - Update own profile information

### Doctor Permissions
- `view_all_doctor_schedules` - View all doctor schedules
- `get_all_doctor_appointments` - View appointments
- `confirm_booking_appointment` - Confirm patient appointments
- `cancel_booking_appointment` - Cancel appointments
- `insert_medical_record` - Create medical records

### Admin Permissions
- `get_patients` - View all patients
- `get_doctors` - View all doctors
- `register_doctors` - Register new doctors
- `delete_patient` - Remove patient accounts
- `set_schedule` - Set doctor schedules

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Database (MySQL/PostgreSQL/MongoDB - configure as needed)

### Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/medical-appointment-system.git
cd medical-appointment-system

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your configuration

# Run the application
npm start

# Development mode with auto-reload
npm run dev
```

## Environment Variables
```env
PORT=3000
DB_HOST=localhost
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db
SESSION_SECRET=your_session_secret_here
JWT_EXPIRES_IN=24h
```

## Middleware Components

### Authentication
- Validates JWT tokens
- Extracts user information from token
- Protects routes requiring authentication

### Authorization
- Checks user role and permissions
- Validates access to specific endpoints
- Returns appropriate error messages

### Validation
- Input validation using express-validator
- Request body, params, and query validation
- Sanitization of user inputs

### Error Handling
- Centralized error catching
- Consistent error response format
- Logging for debugging

## Security Features
- **Password Hashing**: Bcrypt for secure password storage
- **JWT Authentication**: Stateless session management
- **Role-Based Access Control**: Granular permission system
- **Input Validation**: Prevent injection attacks
- **Error Handling**: Secure error messages without sensitive data leakage

## Validation Rules

### User Registration
- Valid email format
- Strong password requirements
- Required fields validation

### Appointment Booking
- Valid doctor ID
- Valid date and time
- Available time slot validation

### Schedule Creation
- Valid date range
- No conflicting schedules
- Proper time slot formatting

## Error Responses
All errors follow a consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Detailed error messages"]
}
```

## Success Responses
All successful operations return:
```json
{
  "success": true,
  "message": "Operation description",
  "data": { ... }
}
```

```
nodejs, express, rest-api, jwt-authentication, medical-system, appointment-scheduling, role-based-access-control, healthcare, backend, javascript, repository-pattern, express-middleware, medical-records, patient-management
```
