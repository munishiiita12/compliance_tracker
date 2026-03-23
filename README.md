# Mini Compliance Tracker

A simple web application to track compliance tasks for different clients, built for LedgersCFO.

## Features
- **Client Management:** View a list of clients and select a client to view their compliance tasks.
- **Task Management:** View, add, and toggle the status of tasks for the selected client.
- **Filtering:** Filter tasks by completion status or category.
- **Overdue Highlighting:** Overdue tasks are clearly highlighted across the UI.

## Tech Stack
- **Frontend:** React, styled with TailwindCSS, bundled with Vite.
- **Backend:** Node.js, Express.
- **Database:** MongoDB (Mongoose).

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (or tweak the `.env` file to use a MongoDB Atlas URI)

### 1. Clone & Setup
```bash
git clone <repository-url>
cd compliance_tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Make sure MongoDB is running on `mongodb://localhost:27017` or update `backend/.env` with your `MONGO_URI`.

Seed the database with initial dummy clients and tasks (Optional but recommended):
```bash
node seed.js
```

Start the backend server:
```bash
npm run dev
# or 
node server.js
```
The backend will run on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`. Open this URL in your browser.

## Tradeoffs & Assumptions

### Tradeoffs
- **Single Monorepo vs Dual Repo:** Chose a single folder containing both frontend and backend for simplicity and ease of review, though in production these are often separated or managed using a monorepo tool like Turborepo.
- **Tailwind vs Component Library:** Used TailwindCSS for customized, lightweight styling without the overhead of heavy component libraries (like MUI or AntD). This allows for a clean, custom look while keeping the bundle size small.
- **No Authentication:** Omitted user authentication intentionally to fulfill the requirement of keeping it simple and focusing purely on the core domain (Clients and Tasks).
- **Basic Error Handling:** Errors are toasted to the UI and logged in the console. In a larger app, a global error boundary and more resilient API handling (like Sentry for backend) would be necessary.

### Assumptions
- A user only views tasks under a chosen client, rather than a global "All Tasks" view.
- Tasks only have two statuses: `Pending` and `Completed`.
- Categories are entered as free text during task creation and can be anything (though the filter dynamically updates to include them).
- The "Priority" field is included on tasks to give users an indication of urgency.
- The default database used is a completely open local MongoDB. No complex DB seeding mechanisms (just a simple script).

## Deployment Instructions

To deploy to production:
1. **Backend:** Deploy the `backend` folder to a service like Render or Heroku. Make sure to set the `MONGO_URI` environment variable to a MongoDB Atlas cluster URI, and set `PORT=...`. Update CORS settings if necessary.
2. **Frontend:** Update `API_URL` in `frontend/src/api.js` to point to your deployed backend URL. Then deploy the `frontend` folder to Vercel or Netlify.

---
*Built with ❤️ for LedgersCFO*
