# Controlled Form & React API Integration

A full-stack application demonstrating a complex, controlled React form with real-time field validation, form-level validation, and asynchronous persistence using an Express API and DynamoDB.

## Features

- **Dynamic Controlled Form**: Built with React, featuring state management for multiple fields (`name`, `email`, `phone`, `category`).
- **Real-Time Validation**: Field errors are displayed in real-time as the user types (e.g., "10-digit Phone Required").
- **Form-Level Validation**: The submit button is conditionally disabled until all fields meet application constraints, adhering to Nielsen's Heuristics for error prevention.
- **Async Persistence**: 
  - Simulates a network delay (5 seconds) during submission to demonstrate robust loading states (`READY`, `SAVING`, `SUCCESS`, `ERROR`).
  - Clears the form only upon successful API save.
- **DynamoDB Integration**:
  - Uses DynamoDB Local via Docker Compose.
  - Queries records dynamically by category using a Global Secondary Index (GSI).
- **Comprehensive Unit Testing**: The API endpoints are fully tested using Jest and Supertest, with DynamoDB connections mocked using `aws-sdk-client-mock`.

## Tech Stack

- **Frontend**: React (Vite), bare-bones CSS styling
- **Backend**: Node.js, Express.js
- **Database**: DynamoDB Local, DynamoDB Admin (GUI)
- **Containerization**: Docker, Docker Compose
- **Testing**: Jest, Supertest

## Getting Started

### Prerequisites

- Docker and Docker Compose installed
- Node.js (v18+)

### Running the App

1. Clone the repository and navigate to the project root.
2. Start the services using Docker Compose:
   ```bash
   docker-compose up -d --build
   ```
3. Once running, access the following services:
   - **Frontend UI**: `http://localhost:5173`
   - **API Server**: `http://localhost:3001`
   - **DynamoDB Admin**: `http://localhost:8001`

### Running Unit Tests

To run the backend API tests:

```bash
cd api
npm install
npm test
```

## Architecture

- **UI Container**: Serves the Vite React application.
- **API Container**: Express backend connecting to DynamoDB. Handles all business logic and artificial delays.
- **DynamoDB Local**: In-memory database container.
- **DynamoDB Admin**: Web GUI to inspect the database tables and items easily.

## Demo

The application demonstrates real-time validation, preventing submission of invalid data, simulating server delay, and dynamic category filtering using the DynamoDB GSI.
