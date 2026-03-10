# Students Backend (NestJS)

REST API for the Students Management System. Uses in-memory storage—no database setup required.

## Setup

```bash
cd backend
npm install
npm run start:dev
```

API runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint        | Description      |
|--------|-----------------|------------------|
| GET    | /students       | Get all students |
| POST   | /students       | Create student   |
| PUT    | /students/:id   | Update student   |
| DELETE | /students/:id   | Delete student   |

## Student Schema

- name, email, age (required)
- phone, department, gender, address (optional)
