# MeetingConnect

MeetingConnect is a web and desktop application that allows users to register, log in securely, and validate meeting links before opening them.

The application provides a web interface built with React and a desktop application built with Electron, connected to a Spring Boot backend.

## Features

- User Registration and Login
- JWT-based authentication
- Password encryption using BCrypt
- Secure API access
- Meeting URL validation
- React-based web application
- Electron-based desktop application
- Logout functionality
- Protected dashboard
- Web and desktop access

## Tech Stack

### Backend
- Java
- Spring Boot
- Spring Security
- JWT
- BCrypt
- MySQL
- Maven

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router

### Desktop
- Electron.js
- Electron Builder

## Project Structure

```text
MeetingConnect/
├── meeting-connect-backend/
├── meeting-connect-frontend/
├── meeting-connect-desktop/
└── README.md
```

## Application Flow

1. Users register through the application.
2. Users log in with their credentials.
3. The backend authenticates users and generates a JWT.
4. The frontend uses the token for authenticated API requests.
5. Users enter a meeting link.
6. The backend validates the meeting URL.
7. Users can open the validated meeting link.

## Security

- Passwords are encrypted using BCrypt.
- Authentication is handled using JWT.
- Protected endpoints require authentication.
- Spring Security is used for API security.
- The application does not publicly display the login source (web or desktop) through its current UI.

## Applications

- Web Application: React.js
- Desktop Application: Electron.js

## Project Status

The web application, backend authentication, meeting link validation and desktop application have been implemented and tested.

## Author

Poonam 