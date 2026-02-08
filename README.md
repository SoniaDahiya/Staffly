# Staffly

A lightweight Human Resource Management System built with React and FastAPI.

![Staffly](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green) ![Python](https://img.shields.io/badge/Python-3.11+-yellow)

## Project Overview

Staffly is a web-based application that allows an admin to:

- **Manage employee records** – Add, view, and delete employees
- **Track daily attendance** – Mark attendance (Present/Absent) for each employee and view records
- **Dashboard** – Overview with summary stats (total employees, present/absent today, departments)

### Bonus Features Implemented

- Filter attendance records by date
- Total present/absent days displayed per employee
- Dashboard summary with stats cards and attendance summary table
- Search/filter employees by name, ID, email, or department

## Tech Stack

| Layer      | Technology                        |
| ---------- | --------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS     |
| Backend    | Python, FastAPI, SQLAlchemy       |
| Database   | SQLite (dev) / PostgreSQL (prod)  |
| Deployment | Vercel (Frontend), Render (Backend) |

## Project Structure

```
HR Management/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI application entry point
│   │   ├── database.py      # Database configuration
│   │   ├── models.py        # SQLAlchemy models
│   │   ├── schemas.py       # Pydantic schemas/validation
│   │   ├── crud.py          # Database operations
│   │   └── routes/
│   │       ├── employees.py  # Employee API endpoints
│   │       ├── attendance.py # Attendance API endpoints
│   │       └── dashboard.py  # Dashboard API endpoint
│   ├── requirements.txt
│   └── Procfile
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API service layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## API Endpoints

### Employees

| Method | Endpoint                | Description         |
| ------ | ----------------------- | ------------------- |
| GET    | `/api/employees/`       | List all employees  |
| GET    | `/api/employees/{id}`   | Get single employee |
| POST   | `/api/employees/`       | Create employee     |
| DELETE | `/api/employees/{id}`   | Delete employee     |

### Attendance

| Method | Endpoint                              | Description                    |
| ------ | ------------------------------------- | ------------------------------ |
| POST   | `/api/attendance/`                    | Mark attendance                |
| GET    | `/api/attendance/employee/{id}`       | Get employee attendance        |
| GET    | `/api/attendance/employee/{id}?date=` | Filter attendance by date      |
| GET    | `/api/attendance/date/{date}`         | Get all attendance for a date  |

### Dashboard

| Method | Endpoint           | Description        |
| ------ | ------------------ | ------------------ |
| GET    | `/api/dashboard/`  | Get summary stats  |

## Steps to Run Locally

### Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`. Visit `http://localhost:8000/docs` for interactive Swagger documentation.

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

### Environment Variables

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:8000
```

**Backend**: No additional environment variables needed for local development. SQLite is used by default.

## Assumptions & Limitations

- **Single admin user** – No authentication/authorization is implemented as per requirements
- **SQLite** is used for local development; PostgreSQL is recommended for production
- **Leave management, payroll, and advanced HR features** are out of scope
- Attendance for the same employee + date combination updates the existing record (upsert behavior)
- Employee ID is manually assigned (not auto-generated) to allow custom ID schemes

## Deployment Notes

- Frontend is deployed on **Vercel** with automatic builds from the `frontend/` directory
- Backend is deployed on **Render** as a web service
- Set `VITE_API_URL` environment variable in Vercel to point to the deployed backend URL
- Set `DATABASE_URL` environment variable in Render for PostgreSQL connection (if using PostgreSQL)
