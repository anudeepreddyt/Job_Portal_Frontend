# JobPortal React Frontend

React + Vite frontend built against the uploaded Spring Boot microservices project.

## Backend gateway

The frontend uses the API Gateway at `http://localhost:8080` through a Vite development proxy. The proxy covers:

- `/users/**` → API Gateway → User Service
- `/job/**` → API Gateway → Job Service
- `/application/**` → API Gateway → Application Service
- `/ai/**` → API Gateway → AI Service

## Pages

- `/login` — JWT login
- `/register` — registration using the project's `Users` model fields
- `/jobs` — active/latest/search jobs with pagination
- `/jobs/:jobId` — job details + apply form
- `/applications` — user's application list and details
- `/profile` — authenticated profile update + password change
- `/ai` — Ollama AI chat endpoint
- `/admin` — admin job/user/application management controls exposed by the backend

## Run

Start the Spring Boot microservices and API Gateway first. The API Gateway should be available at port `8080`.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Authentication

Login stores the JWT returned by `/users/login` in local storage and automatically sends it as a Bearer token for subsequent requests.

The current backend application API requires a `userId` for applying and does not return `userId` from `/users/profile`, so the Apply and My Applications screens intentionally ask for the User ID rather than inventing one.

## Important backend note

The uploaded backend has admin checks implemented inside the Job and Application services, while the Job/Application service security configurations currently permit requests. The frontend therefore shows admin controls when the locally stored profile has role `ADMIN`; the backend remains the source of truth for authorization.
