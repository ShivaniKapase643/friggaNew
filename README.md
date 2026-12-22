# JobTrack

JobTrack is a full-stack MERN job application tracker for students, fresh graduates, and job seekers. It stores application details in MongoDB and provides a searchable, filterable dashboard for monitoring every opportunity from Applied through Rejected or Selected.

## Project overview

Job seekers often track applications across spreadsheets, browser tabs, and notes. JobTrack centralizes company details, role information, application dates, statuses, job types, links, descriptions, and personal follow-up notes. The dashboard and application list are populated from MongoDB through an Express REST API; no application records or counts are mocked in the frontend.

## Features

- MongoDB-backed application create, read, update, and delete operations.
- Dynamic dashboard totals for total, applied, interview, selected, and rejected applications.
- Recent applications with edit and delete actions.
- Case-insensitive search across company name and job role.
- Combined status and job-type filters with a clear-filters action.
- Required-field, enum, date, and HTTP/HTTPS URL validation.
- Edit modal, delete confirmation, loading indicators, empty states, API error states, and toast notifications.
- Responsive sidebar dashboard for desktop, tablet, and mobile layouts.
- Centralized Axios API service and consistent backend JSON response envelope.
- Centralized Express error middleware and invalid-MongoDB-ID handling.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite, JavaScript, React Router DOM, Axios, Lucide React, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Environment | dotenv |
| Testing | Jest, Supertest |
| Development | Git, GitHub, Code0 VS Code Extension |

## Architecture

```text
Browser (React/Vite)
        |
        | Axios HTTP requests
        v
Express REST API
        |
        | Mongoose
        v
MongoDB database
```

Frontend presentation and routing live in `frontend/src`. Browser API calls are centralized in `frontend/src/services/applicationService.js`. Backend routing, validation, persistence, and statistics logic are separated into routes, controllers, models, middleware, and database configuration.

## Project structure

```text
JobTrack/
├── backend/
│   ├── config/db.js
│   ├── controllers/applicationController.js
│   ├── middleware/errorMiddleware.js
│   ├── models/Application.js
│   ├── routes/applicationRoutes.js
│   ├── tests/
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── .env.example
├── .github/copilot-instructions.md
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 20.19 or newer and npm.
- MongoDB running locally or a MongoDB Atlas connection string.
- Git.

## Environment configuration

Create `backend/.env` from `backend/.env.example`:

```dotenv
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
```

Create `frontend/.env` from `frontend/.env.example`:

```dotenv
VITE_API_URL=http://127.0.0.1:5000/api
```

Never commit `.env` or credentials. Both environment files are ignored by Git.

## Installation

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

On Windows PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Replace the example MongoDB URI with the URI for your local or hosted database.

## Run the application

Start both services from the repository root:

```bash
npm run dev
```

Start them separately:

```bash
npm run dev:api
npm run dev:web
```

Local addresses:

- Frontend: `http://localhost:5173` or `http://127.0.0.1:5173`
- Backend: `http://localhost:5000`
- API health check: `http://localhost:5000/api/health`

The backend connects to MongoDB before listening for requests. If MongoDB is unavailable or `MONGO_URI` is missing, the server exits instead of accepting persistence-free requests.

## REST API

API responses use a consistent envelope containing `success`, and, when applicable, `message`, `data`, `count`, or `errors`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/applications` | Create an application |
| `GET` | `/api/applications` | List applications; supports `q`, `status`, and `jobType` |
| `GET` | `/api/applications/:id` | Retrieve one application |
| `PUT` | `/api/applications/:id` | Update an application |
| `DELETE` | `/api/applications/:id` | Delete an application |
| `GET` | `/api/applications/stats` | Retrieve dashboard counts |
| `GET` | `/api/health` | Check API availability |

Allowed job types: `Full-time`, `Internship`, `Part-time`.

Allowed statuses: `Applied`, `Interview`, `Selected`, `Rejected`.

Example create payload:

```json
{
  "companyName": "Northstar Labs",
  "jobRole": "Frontend Engineer",
  "location": "Remote",
  "jobType": "Full-time",
  "appliedDate": "2026-03-12",
  "status": "Applied",
  "description": "Build accessible web experiences",
  "applicationLink": "https://example.com/careers",
  "notes": "Follow up next week"
}
```

## Testing and verification

```bash
npm test
npm run lint
npm run build
```

Verification performed:

- 7 Jest tests pass across API routing and database-connection error handling.
- Frontend ESLint passes with no errors.
- Vite production build succeeds.
- Live MongoDB smoke testing verified create, list/search/filter, detail retrieval, statistics, update, delete, required validation, invalid IDs, and empty results.
- The MongoDB smoke-test record was deleted after verification so the repository database contains no dummy applications.

The automated API suite uses mocked persistence for deterministic route/controller tests. A real MongoDB instance is needed to verify database writes and persistence.

## Screenshots and demonstration

Use the running application to demonstrate:

1. Dashboard statistics and recent applications.
2. Add-application form validation and success notification.
3. Combined search and status/job-type filters.
4. Edit modal and delete confirmation.
5. Empty and error states.

Add final screenshots to a `screenshots/` directory before submission, or publish a short local/cloud demo. The repository currently documents the exact workflows; no mock or demonstration data is included in the application.

## Code0 AI development experience

Code0 is required for this submission and is listed here as the requested AI-assisted development tool. No genuine Code0 session transcript was available during repository preparation, so this section intentionally does not claim that Code0 was used. Record only interactions that actually occurred in Code0, and do not mark verification complete unless you personally ran the resulting command or test.

| Development activity | Prompt or assistance requested | How Code0 helped | Independent verification | Final outcome |
| --- | --- | --- | --- | --- |
| Project architecture and scaffolding | To be filled after the actual Code0 session |  |  |  |
| React component and page implementation | To be filled after the actual Code0 session |  |  |  |
| Express/Mongoose API implementation | To be filled after the actual Code0 session |  |  |  |
| MongoDB/CORS or submission debugging | To be filled after the actual Code0 session |  |  |  |
| Testing and final refactoring | To be filled after the actual Code0 session |  |  |  |

To complete this section accurately, open [Code0 in the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0), use it for 3–5 sessions, and replace each row with the exact task, assistance, independent test or browser check, and outcome. This placeholder avoids inventing AI-use claims.

## Security and data handling

- Database credentials and local environment files are excluded from Git.
- `.env.example` contains variable names and safe local defaults only.
- The frontend never stores application records as mock data.
- MongoDB IDs are validated before detail, update, and delete operations.

## Submission repository

Repository: `https://github.com/ShivaniKapase643/FriggaSubmission`

To submit:

1. Confirm that the repository is public.
2. Push the completed source and README.
3. Verify environment examples contain no credentials.
4. Add screenshots or a deployed demo link.
5. Complete the Code0 activity table with genuine sessions.
