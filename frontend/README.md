# Sports API Frontend

React + TypeScript frontend for the Sports API backend.

## Setup

### 1. Configure Environment

The frontend connects to the backend API. Create a `.env` file (already provided):

```
VITE_API_URL=http://localhost:3000
```

Adjust the port if your backend runs on a different port.

### 2. Install & Run

```bash
npm install
npm run dev
```

The app will start on `http://localhost:5173`.

### 3. Backend Requirements

Ensure the backend is running before starting the frontend:

```bash
cd ../backend
npm run dev
```

## Features

### Authentication
- **Signup**: Create a new user account (default role is User/1)
- **Signin**: Login with email and password
- Role-based access control (Admin=0, User=1)

### Admin Dashboard (Role 0)
- View all registered users with role 1
- CRUD operations for sports products (create, update, delete)

### User Features (Role 1)
- View products (read-only)
- Cannot access admin dashboard

## Tech Stack

- React 18
- TypeScript
- Tailwind CSS
- Zustand (state management)
- React Router DOM
- Axios
- React Hook Form + Zod (validation)
- React Hot Toast (notifications)

## Folder Structure

```
src/
  app/
    App.tsx        # Main app with routes
    Layout.tsx     # Main layout wrapper
    routes.tsx     # Route guards
  assets/
    logo.jpeg      # Application logo
  components/
    atoms/         # Basic UI elements
    molecules/     # Composed components
    organisms/     # Complex components
  pages/           # Route pages
  services/        # API services
  stores/          # Zustand stores
  types/           # TypeScript types
  utils/           # Validators
```

## Reference Images

The UI design references:
- `C:\Users\isaac\Downloads\Imagen1.png` - Signin screen reference
- `C:\Users\isaac\Downloads\Imagen2.png` - Signup screen reference
- `C:\Users\isaac\Downloads\logo.jpeg` - Application logo

## Creating an Admin User

To create an admin user, use the signup API directly with `rol: 0`:

```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "lastname": "User",
    "email": "admin@example.com",
    "phone": "9999999999",
    "document": "ADMIN001",
    "country": "USA",
    "date_register": "2024-01-15",
    "gender": "male",
    "rol": 0,
    "password": "adminpass123",
    "password_confirm": "adminpass123"
  }'
```

Or create a regular user through the signup page and manually update the role in the database.
