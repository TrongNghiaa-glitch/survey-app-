Survey App (Full)
-----------------
Frontend: React + Material-UI (in client/)
Backend: Node.js + Express + MongoDB (in server/)

Quick start:
1. Backend:
   cd server
   npm install
   copy .env.example to .env and set MONGO_URI and JWT_SECRET
   npm run dev

2. Frontend:
   cd client
   npm install
   set REACT_APP_API if needed (default http://localhost:5000/api)
   npm start

Notes:
- The app requires MongoDB running locally or set MONGO_URI.
- Responses are protected: user must login to submit, and only 1 response per user per survey is allowed.
