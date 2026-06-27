# CLAUDE.md - tour (Tour Management Platform)

This is a full-stack Tour Management Platform that allows users to browse travel tours, register accounts, and book travel guides. It features a Node.js Express backend and a React frontend built with Bootstrap.

## Tech Stack & Architecture
- **Backend API**: Node.js / Express.js / MongoDB Mongoose ORM (located in `tour-management-backend/`)
- **Authentication**: JSON Web Token (JWT) & bcryptjs password hashing
- **Frontend Client**: React.js / Create React App / React Bootstrap (located in `tour-management-frontend/`)

---

## Quick Start Commands

### 1. Run the Backend API (Express + MongoDB)
Ensure your MongoDB local instance or URI is configured in the `.env` file inside `tour-management-backend/`.
```bash
cd tour-management-backend
# Install Node dependencies
npm install

# Start Express server
npm start
```
- The backend server typically runs on `http://localhost:5000` (or defined port in `.env`).

### 2. Run the Frontend Client (React)
```bash
cd tour-management-frontend
# Install packages
npm install

# Start React development server
npm start
```
- Client runs at `http://localhost:3000`

---

## Code Style & Guidelines
- **Node Backend**:
  - Structuring: Follows MVC pattern (Controllers, Models, Routes directories).
  - Validation: Endpoint requests should validate parameters via `express-validator`.
  - Naming: camelCase for variables/methods, PascalCase for Mongoose models.
- **React Frontend**:
  - Styling: Standard responsive Bootstrap grid and elements (`react-bootstrap`).
  - Routing: Main application navigation defined in `App.js` with `react-router-dom`.
  - HTTP requests: Handled via `axios` targeting backend endpoints.
