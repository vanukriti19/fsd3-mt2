# Campus Event Registration System

Render link: https://fsd3-mt2-f4nt.onrender.com
Live app: https://fsd3-mt2-1-zgmr.onrender.com

Full-stack MERN application built with React (Vite), Express, and MongoDB/Mongoose (`CampusEventDB`).

## Folder Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── event.controller.js
│   │   └── registration.controller.js
│   ├── models/
│   │   ├── Event.js
│   │   └── Registration.js
│   ├── routes/
│   │   ├── event.routes.js
│   │   └── registration.routes.js
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── EventForm.jsx
│   │   │   ├── EventList.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── RegistrationForm.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Events.jsx
│   │   │   └── Registrations.jsx
│   │   ├── services/
│   │   │   ├── event.service.js
│   │   │   └── registration.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Database & Rules

- **Database**: `CampusEventDB`
- **Collections**: `events`, `registrations` (`timestamps: true`)
- **Validation & Business Rules**:
  - All fields required in both schemas
  - Event categories: `Workshop`, `Seminar`, `Hackathon`, `Competition`
  - Validates MongoDB ObjectIds (`400` on invalid ID)
  - Event must exist (`404` if missing)
  - Prevents duplicate registration per `(rollNumber, eventId)` via controller check + unique compound index (`409`)
  - Rejects registration when event reaches `maxParticipants` (`400`)
  - Deleting an event deletes all associated registrations

## API Endpoints

- `POST /api/events` — Create an event
- `GET /api/events` — List events (supports optional `?search=` title filter)
- `DELETE /api/events/:id` — Delete event and its registrations
- `POST /api/registrations` — Register a student for an event
- `GET /api/registrations` — List registrations populated with `eventId`

## Local Setup

1. **Backend**:
   ```bash
   cd backend
   npm install
   # Configure MONGO_URI in backend/.env
   npm run dev
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   # Configure VITE_API_URL in frontend/.env
   npm run dev
   ```
