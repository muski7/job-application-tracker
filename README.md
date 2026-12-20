# Job & Internship Application Tracker

A full-stack **MERN** web application built to organize, track, and manage job and internship applications in one place. Instead of scattering applications across spreadsheets, emails, and bookmarks, users can log opportunities, update interview stages, search and filter records, and monitor live status counts backed by MongoDB.

---

## Features & Functionality

- **Full CRUD Management:** Add, view, edit, and delete job or internship applications.
- **Status Pipeline:** Track applications across five stages: `Applied`, `Screening`, `Interview`, `Offer`, and `Rejected`.
- **Live Summary Dashboard:** Displays total application count and per-stage counts computed via a MongoDB aggregation pipeline (`/api/applications/stats`).
- **Filtering & Search:** Filter applications by status tab or search by company name and role title.
- **Client & Server Validation:** Inline React form validation for required fields and URL format, paired with Mongoose schema validation (including `http://`/`https://` URL parsing and preventing a `followUpDate` earlier than `appliedDate`).
- **Centralized Error Handling:** Express error middleware translates Mongoose `CastError`, `ValidationError`, and duplicate-key errors into clean JSON responses (`400` / `404` / `409`) instead of crashing the server.
- **UI States:** Handles loading, empty, and server/validation error states cleanly.

---

## Technologies Used

- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas / local) with Mongoose ODM
- **Tooling:** Code0 (CodeZero) VS Code Extension (`frigga.code0`) via OpenRouter, Git & GitHub, Nodemon

---

## Application Architecture

The project follows a clean separation of concerns between the React frontend and an MVC-structured Express/MongoDB backend:

```text
job-application-tracker/
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                      # MongoDB connection setup
│   │   ├── models/
│   │   │   └── Application.js             # Mongoose schema, validators & indexes
│   │   ├── controllers/
│   │   │   └── applicationController.js   # CRUD + aggregation logic
│   │   ├── routes/
│   │   │   └── applicationRoutes.js       # Express REST endpoints
│   │   ├── middleware/
│   │   │   └── errorHandler.js            # Centralized error middleware
│   │   └── server.js                      # App entry point & middleware wiring
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   │   ├── api/
│   │   │   └── applications.js            # Axios API service layer
│   │   ├── components/
│   │   │   ├── StatsCards.jsx             # Summary counts dashboard
│   │   │   ├── FilterBar.jsx              # Status tabs & search input
│   │   │   ├── ApplicationForm.jsx        # Add / Edit modal with validation
│   │   │   └── ApplicationCard.jsx        # Application card with Edit/Delete
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── screenshots/
│   ├── dashboard-search.png
│   ├── add-modal-validation.png
│   └── date-validation-error.png
├── .gitignore
└── README.md
```

### REST API Endpoints

Base path: `/api/applications`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/applications` | Fetch all applications (supports `?status=` and `?search=`) |
| `GET` | `/api/applications/stats` | Return total count and counts grouped by status |
| `GET` | `/api/applications/:id` | Fetch a single application by MongoDB ObjectId |
| `POST` | `/api/applications` | Create a new application (`201 Created`) |
| `PUT` | `/api/applications/:id` | Update an existing application (`runValidators: true`) |
| `DELETE` | `/api/applications/:id` | Delete an application |

*Note: `/stats` is registered before `/:id` in `applicationRoutes.js` so Express does not treat `"stats"` as a MongoDB ObjectId.*

---

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster URI or a running local MongoDB instance

### 1. Clone the Repository
```bash
git clone [https://github.com/muski7/job-application-tracker.git](https://github.com/muski7/job-application-tracker.git)
cd job-application-tracker
```

### 2. Backend Setup
```bash
cd server
npm install
cp .env.example .env
```
Update `server/.env` with your MongoDB connection string:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

### 3. Frontend Setup
Open a new terminal from the project root:
```bash
cd client
npm install
cp .env.example .env
```
*(Optional)* Update `client/.env` if your backend runs on a different URL:
```env
VITE_API_URL=http://localhost:5000/api/applications
```

---

## Running the Application

Run both servers in separate terminals:

**Terminal 1 — Backend (`http://localhost:5000`):**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```bash
cd client
npm run dev
```

Open **`http://localhost:5173`** in your browser to use the app.

---

## Screenshots

### Dashboard & Live Search
Displays summary cards (Total, Applied, Screening, Interview, Offer, Rejected), status filter tabs, and live search filtering.
![Dashboard and Search](screenshots/dashboard-search.png)

### Add Application Modal & Inline Validation
Client-side validation catches empty required fields and invalid job posting URLs before sending a request.
![Add Application Modal Validation](screenshots/add-modal-validation.png)

### Server-Side Validation Error Handling
Mongoose schema validation rejects invalid dates (such as a follow-up date earlier than the applied date) and displays the error cleanly in the UI.
![Date Validation Error Banner](screenshots/date-validation-error.png)

---

## AI Development Experience (Code0)

I used the **Code0 (CodeZero) VS Code extension** (`frigga.code0`) connected via OpenRouter throughout review, hardening, and testing of this project. It was most useful for reading individual files directly in context, spotting edge cases I had overlooked, and generating structured test payloads.

At the same time, using Code0 reinforced the importance of **independently verifying every AI suggestion** before changing code. On several occasions it suggested invalid Mongoose syntax, overly strict schema rules that didn't match the app's requirements, or unnecessary middleware (such as JWT error handling for a single-user app without auth). Reviewing every recommendation critically kept the codebase clean and accurate.

---

## Specific Tasks Completed with Code0

### 1. Backend Error-Handling Review (`server/src/middleware/errorHandler.js`)
- **How Code0 helped:** Reviewed how `CastError` and `ValidationError` were handled and flagged missing edge cases: no `res.headersSent` guard, no `500` error logging, potential crashes if `err.errors` were undefined, omitting `err.path` on `CastError`, and separate `if` blocks instead of `if / else if`.
- **Independent verification:** Filtered out suggestions that didn't fit this project (such as JWT error checks) and confirmed `errorHandler` was already mounted after routes in `server.js`. Tested malformed IDs at `GET /api/applications/invalid-id-123` to verify a clean JSON `400` response.
- **Outcome:** Updated `errorHandler.js` with `res.headersSent`, safe `err.errors` handling, `err.path` details, `11000` duplicate-key handling, `if / else if` control flow, and server-side logging for unhandled `500` errors.

### 2. Mongoose Schema & Data-Integrity Review (`server/src/models/Application.js`)
- **How Code0 helped:** Identified weak URL validation (bare `http://` passing regex), recommended checking that `followUpDate >= appliedDate`, and suggested indexing frequently queried fields.
- **Independent verification:** Caught invalid Mongoose syntax in Code0's snippet (`$set` inside a schema definition and an `indexes: [...]` option) and rejected making `jobUrl` required or adding a unique `(company, jobUrl)` index so referrals without URLs continue to work.
- **Outcome:** Refactored `Application.js` using valid Mongoose syntax—JavaScript's built-in `URL` parser for `jobUrl`, a `followUpDate >= appliedDate` validator covering both `POST` and `PUT`, and proper `applicationSchema.index(...)` calls for `status`, `company`, `role`, and `createdAt`. Verified both invalid URLs and reversed dates return `400` errors.

### 3. API Test Payload Generation (`server/src/controllers/applicationController.js`)
- **How Code0 helped:** Generated 5 structured JSON test payloads for `POST /api/applications` (2 valid, 3 invalid) covering defaults, full explicit fields, missing required `company`, invalid `status` enum (`"Hired"`), and disallowed `ftp://` URL protocol.
- **Independent verification:** Sent the payloads to the local Express API via PowerShell (`Invoke-RestMethod`) and checked `GET /api/applications/stats` after each request.
- **Outcome:** Confirmed valid payloads returned `201 Created` and incremented the expected status counts, while invalid payloads returned `400 Bad Request` without inserting bad documents into MongoDB.

### 4. Client-Side Inline Validation Audit (`client/src/components/ApplicationForm.jsx`)
- **How Code0 helped:** Explained how `validate()`, `handleChange`, and `handleSubmit` handle submit-time validation with `noValidate`, identified checks delegated to the server (character limits, date ordering, full URL parsing), and recommended manually testing `followUpDate` before `appliedDate`.
- **Independent verification:** Caught a small self-contradiction in Code0's response about bare `https://` against `/^https?:\/\/.+/`, then manually tested reversed dates and malformed URLs in the browser UI.
- **Outcome:** Verified the boundary between client and server validation end to end, confirming the UI surfaces backend validation errors cleanly via the error banner.

---

## Testing & Known Limitations

### Tested Workflows
- Creating, editing, and deleting applications with MongoDB persistence across page refreshes (`F5`)
- Status tab filtering and live search by company/role
- Summary dashboard stat updates matching database records
- Empty required fields, invalid URL formats (`url`, `ftp://...`), reversed dates (`followUpDate < appliedDate`), invalid status enums, and malformed MongoDB ObjectIds

### Known Limitations
- **No authentication / multi-user support:** Designed as a single-user personal tracker; login and user-scoped collections are not implemented.
- **No pagination:** `GET /api/applications` returns all matching records, which is fast for personal use but would need pagination at large scale.
- **Date-order check is server-side only:** Reversed dates (`followUpDate < appliedDate`) are caught by Mongoose and shown in the top error banner rather than inline beneath the date picker.
- **No automated test suite:** Verification was performed manually via the browser UI and API requests rather than Jest/Supertest.
- **Local development setup:** Currently configured to run locally; no live deployment URL is attached.