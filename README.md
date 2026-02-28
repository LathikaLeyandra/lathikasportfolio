# Lathika Leyandra's Portfolio

A fully responsive, production-ready personal portfolio website built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It includes a customized dark/light mode toggle, dynamic projects section, responsive layouts, an Admin dashboard, and animated UI elements.

## Folder Structure

```
portfolio/
│
├── client/                     # Frontend built with Vite + React + Tailwind + Framer Motion
│ ├── public/                   # Static assets
│ ├── src/
│ │ ├── components/             # Reusable UI components (Navbar, Footer, ProtectedRoute)
│ │ ├── context/                # React Context providers (ThemeContext, AuthContext)
│ │ ├── pages/                  # Page layouts (Home, About, Projects, Achievements, Contact, Admin)
│ │ ├── App.jsx                 # Main application router
│ │ ├── index.css               # Global CSS & Tailwind configuration
│ │ └── main.jsx                # React Entry point
│ ├── package.json
│ └── vite.config.js
│
├── server/                     # Backend built with Node.js + Express + MongoDB
│ ├── config/                   # Database configuration
│ ├── controllers/              # Business logic (Auth, Projects, Contact)
│ ├── data/                     # Seed data for initialization
│ ├── middleware/               # Auth protection middleware
│ ├── models/                   # Mongoose schemas (User, Project, Message)
│ ├── routes/                   # API routes
│ ├── seeder.js                 # Initialization script to inject Admin user and mock projects
│ ├── server.js                 # Main server file
│ └── package.json
│
└── README.md
```

## Setup & Local Development

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas URI

### 1. Database Setup
Ensure MongoDB is running locally on port `27017` or change the `MONGODB_URI` environment variable.

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (Environment variables example):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=supersecretportfoliojwttoken
NODE_ENV=development
```

**Seed the database (Creates the initial Admin and Projects):**
```bash
node seeder.js
```
*Note: The script creates an admin with email: `lathikaleyandra295@gmail.com` and password: `adminpassword`.*

**Run the backend server:**
```bash
npm run dev
# OR
node server.js
```

### 3. Frontend Setup
```bash
cd client
npm install
```

**Run the frontend development server:**
```bash
npm run dev
```

Visit `http://localhost:5173` to view the website.

## Admin Dashboard

To access the admin dashboard:
1. Navigate to `/admin`
2. Login with the seeded admin credentials.
3. Manage your projects and view contact messages seamlessly.

## Deployment Steps

### Backend (Render)
1. Push your code to GitHub.
2. Sign up on Render (render.com).
3. Create a new "Web Service" and connect your GitHub repository.
4. Set the Root Directory to `server`.
5. Build Command: `npm install`
6. Start Command: `node server.js`
7. Add Environment Variables (`PORT`, `MONGODB_URI` from Atlas, `JWT_SECRET`, `NODE_ENV=production`).
8. Deploy.

### Database (MongoDB Atlas)
1. Sign up on MongoDB Atlas.
2. Create a new cluster.
3. In "Database Access", create a new database user.
4. In "Network Access", allow your IP address or `0.0.0.0/0` for universal web access.
5. Get your connection URI, replace `<password>` with the password, and set it as `MONGODB_URI` in Render.

### Frontend (Vercel)
1. Sign up on Vercel.
2. Import your GitHub repository.
3. Set the Framework Preset to "Vite".
4. Set the Root Directory to `client`.
5. Set Environment Variables if any (update `server.js` URL pointers from `localhost:5000` to your Render API deployment URL in the React code using `.env`).
6. Deploy.

---
*Developed with ♥ by Lathika Leyandra M.*
