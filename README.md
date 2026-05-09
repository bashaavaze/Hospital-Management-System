# Hospital Appointment and Patient Record Management System

Welcome to the MedCare Plus codebase! This is a production-ready, full-stack Hospital Management system featuring Role-Based Access Control, built with the MERN stack (MongoDB, Express, React, Node.js) and Tailwind CSS.

## Features Included
1. **Patient Portal**: Register, book appointments, and view clinical diagnosis reports.
2. **Doctor Portal**: Manage schedule, view assigned appointments, add medical records and prescriptions.
3. **Admin Dashboard**: System-wide statistics and manual approval of Doctor registrations.
4. **Security**: JWT Authentication and BCrypt hashing.
5. **UI**: Premium Tailwind CSS Responsive interface.

## Quick Start Guide

> **Note**: You must have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/try/download/community) installed on your system to run this project. 

### 1. Start the Backend

Open a new terminal, navigate to the `backend` folder, and configure MongoDB:

```bash
cd backend
npm install
```

Make sure your MongoDB server is running locally on port `27017` via `mongodb://127.0.0.1:27017/hospitalDB` (Check the `.env` file).

Run the backend server:
```bash
npm run dev
```
The server will start on `http://localhost:5000`.

### 2. Start the Frontend

Open another terminal, navigate to the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on your local Vite server (likely `http://localhost:5173`).

### 3. Usage Flow
- Go to the frontend URL.
- Register an account. The default role is "Patient".
- Test the system by trying to register a "Doctor" role. Note that Doctor accounts must be approved by an Admin!
- You can manually promote a user to `role: "admin"` directly in MongoDB Compass or the Mongo Shell to access the Admin Dashboard endpoint `/admin-dashboard`.

## Deployment Strategy

**Frontend (Vercel / Netlify):**
1. Run `npm run build` in the `frontend` folder.
2. The `dist` folder will be generated. You can link your GitHub repo to Vercel/Netlify, ensuring the framework preset is set to Vite.

**Backend (Render / Heroku):**
1. Deploy the `backend` folder as a Node.js API.
2. Set your environment variables (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`) in the hosting provider dashboard.
3. In the React `vite.config.js`, change the proxy from `http://127.0.0.1:5000` to the new production backend URL before deploying the frontend.
