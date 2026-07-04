# New ERA Convent School - Website & CMS Monorepo

Welcome to the full-stack portal code for **New ERA Convent School, Baran, Rajasthan**. This repository contains both the backend API server and the Next.js frontend, organized as a monorepo.

## 📁 Repository Structure
```
new-era-convent-school/
├── backend/                  # Node.js + Express.js API Server (TypeScript)
│   ├── prisma/               # Prisma SQLite schema & migrations
│   └── src/                  # CRUD controllers, Auth middlewares & routers
└── frontend/                 # Next.js 14+ (App Router, Tailwind CSS, TypeScript)
    └── src/                  # Public routing screens & Admin CMS panel view
```

---

## 🛠️ Quick Start & Local Setup

Ensure you have **Node.js (v18+)** and **NPM (v9+)** installed.

### 1. Install Dependencies
Run npm installations in both frontend and backend directories:
```bash
# In backend/ directory
cd backend
npm install

# In frontend/ directory
cd ../frontend
npm install
```

### 2. Setup the Database (SQLite dev.db)
Initialize the SQLite database, sync the Prisma schema, and generate the Prisma Client:
```bash
cd ../backend
npx prisma db push
```

### 3. Seed Default Credentials & Mock Data
Run the database seed script to insert basic roles, website settings, mock articles, and the default Super Admin user:
```bash
npx ts-node prisma/seed.ts
```

### 4. Run Development Servers
Start both the backend server (running on port `5000`) and the Next.js dev server (running on port `3000`):
```bash
# In backend/ directory
npm run dev

# In another terminal, inside frontend/ directory
npm run dev
```

---

## 🔑 Default Admin Credentials
To log in to the administrative CMS panel, visit `http://localhost:3000/login` and use:
- **Email:** `admin@neweraconvent.com`
- **Password:** `admin123`

---

## 🛢️ Upgrading from SQLite to MySQL for Production

To upgrade the database layer to MySQL for production hosting:

1. Open `backend/prisma/schema.prisma` and change the database provider:
   ```prisma
   datasource db {
     provider = "mysql"
     url      = env("DATABASE_URL")
   }
   ```
2. Update the `DATABASE_URL` value inside `backend/.env` to point to your live MySQL server connection string:
   ```env
   DATABASE_URL="mysql://username:password@localhost:3306/new_era_db"
   ```
3. Run the Prisma push command to instantiate tables inside your MySQL instance:
   ```bash
   npx prisma db push
   ```
