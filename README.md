# Final Project – Champion Archive

## Table of Contents

- [Introduction](#introduction)
- [Project Description](#project-description)
- [File Structure](#file-structure)
- [Code & Logic](#code--logic)
- [Screenshots](#screenshots)
- [Setup](#setup)
- [Contributions](#contributions)
- [Challenges Faced](#challenges-faced)
- [Final Reflections](#final-reflections)

## Introduction

**Champion Archive** is a full-stack web application that allows League of Legends fans to view the evolution of champion designs, test their knowledge through quizzes, and share their gameplay moments. The project addresses the need for a centralized platform where users can record and follow champion history across while engaging with an interactive community.

**Target Users:** League of Legends players, esports enthusiasts, and fans of champion lore.

**Key Goals:**
- Provide detailed champion history and design evolution
- Enable users to test their knowledge through interactive quizzes
- Allow users to submit and share gameplay highlights

This project is inspired by League of Legends but implements original features like gameplay submission workflows and region-based champion exploration.

## Project Description

### Main Features

**Champion Exploration (3 Pages):**
- **Champions 1 (Void):** Displays Kha'Zix and Cho'Gath with image carousels showing design evolution
- **Champions 2:** Displays Urgot and Sivir (partner's work)
- **Champions 3 (Shurima):** Interactive selection screen to choose between Nasus and Azir

Each champion page includes:
- Image carousel with multiple splash arts
- Info buttons (Rework History, Ability History, Stat Changes, Legendary Moments)
- YouTube gameplay links
- Detailed champion descriptions

**Interactive Quiz System:**
- 30 questions across 6 champions
- Customizable question count (5-20 questions)
- Real-time scoring and feedback
- Quiz history tracking per user

**Gameplay Upload & Management:**
- Users submit YouTube gameplay clips
- Champion selection dropdown
- Description and metadata input
- Submissions sent for admin review

**User Dashboard:**
- View all personal gameplay submissions
- Track submission status (Pending/Approved)
- View quiz history with scores and dates
- Delete own submissions
- Personal statistics overview

**Admin Panel:**
- Review all user submissions
- Approve/reject gameplay clips
- Delete inappropriate content
- Real-time status updates

### User Flow

1. **Authentication:** Users sign up/login → Redirected to home page
2. **Exploration:** Browse champion pages by region → View champion details and history
3. **Quiz:** Take quiz → View results → Retry or return home
4. **Upload:** Submit gameplay clip → Pending review → Admin approves/rejects
5. **Dashboard:** View personal submissions → Check approval status → View quiz history

### CRUD Operations

**Gameplay Submissions (Primary CRUD Entity):**
- **CREATE:** POST `/submissions` - User uploads gameplay clip
- **READ:** GET `/submissions` - Fetch all submissions (filtered by user in dashboard)
- **UPDATE:** PUT `/submissions/:id` - Admin approves submission
- **DELETE:** DELETE `/submissions/:id` - User or admin deletes submission

**Champions (Read-Only):**
- **READ:** GET `/getChampions` - Fetch all champions for display
- **READ:** GET `/champion/:id` - Fetch single champion by ID
- **READ:** GET `/championKey/:key` - Fetch champion by key (for search)

**Quiz Results (Create/Read):**
- **CREATE:** POST `/quiz/submit` - Submit quiz answers and store results
- **READ:** GET `/quizResults/:accountId` - Fetch user's quiz history

## File Structure
```
NM_16/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Champions1.jsx          # Void champions (John)
│   │   │   ├── Champions1.css
│   │   │   ├── Champions2.jsx          # Urgot/Sivir (Morgan)
│   │   │   ├── Champions2.css
│   │   │   ├── Champions3.jsx          # Shurima champions (John)
│   │   │   ├── Champions3.css
│   │   │   ├── GameplayUpload.jsx      # Upload form (John)
│   │   │   ├── GameplayUpload.css
│   │   │   ├── UserDashboard.jsx       # User dashboard (John)
│   │   │   ├── UserDashboard.css
│   │   │   ├── Quiz.jsx                # Quiz feature (Morgan)
│   │   │   ├── Quiz.css
│   │   │   ├── AdminPanel.jsx          # Admin panel (Morgan)
│   │   │   ├── Login.jsx               # Login page (Morgan)
│   │   │   ├── Signup.jsx              # Signup page (Morgan)
│   │   │   ├── Home.jsx                # Landing page (Morgan)
│   │   │   └── Navbar.jsx              # Navigation with search (Morgan)
│   │   ├── App.jsx                     # Main routing
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── index.js                        # Express server with all routes
│   ├── package.json
│   └── mongo_backup_data/
│       ├── champions/
│       │   └── championdata.json       # Champion data (6 champions)
│       └── quiz/
│           └── quizdata.json           # Quiz questions (30 total)
│
└── Documents/
    ├── Technical_Report.pdf
    └── Demo_Video.mp4
```

## Code & Logic

### Frontend ↔ Backend Communication

The frontend communicates with the backend through RESTful API calls using `fetch`:

### Database Integration

MongoDB stores three main collections:
- `champions` - Champion data with images, descriptions, and history
- `quiz` - Quiz questions organized by champion
- `quizResults` - User quiz attempt records
- `submissions` - User-uploaded gameplay clips (currently in-memory, ready for MongoDB migration)
```javascript

## Setup

### Prerequisites
- Node.js
- MongoDB
- Git

### Installation Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd NM_16
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Set up MongoDB**
   - Start MongoDB service (or open MongoDB Compass)
   - Create database: `secoms3190`
   - Import data:
     - Collection `champions`: Import `backend/mongo_backup_data/champions/championdata.json`
     - Collection `quiz`: Import `backend/mongo_backup_data/quiz/quizdata.json`

5. **Start the backend server**
```bash
cd backend
node index.js
```
6. **Start the frontend** (in a new terminal)
```bash
cd frontend
npm run dev
```

7. **Access the application**
   - Open browser to `http://localhost:5173`
   - Default login credentials:
     - **User:** username: `user`, password: `123`
     - **Admin:** username: `admin`, password: `123`

## Contributions

### John Hartnett (Member 2)
**Frontend:**
- Champions1.jsx - Void champions page (Kha'Zix & Cho'Gath) with image carousels and info system
- Champions3.jsx - Shurima champions page (Nasus & Azir) with selection screen
- GameplayUpload.jsx - Gameplay submission form with validation
- UserDashboard.jsx - User dashboard displaying submissions and quiz history
- All associated CSS files (Champions1.css, Champions3.css, GameplayUpload.css, UserDashboard.css)
- Login.jsx - Authentication pages

**Backend:**
- Tested and verified champion CRUD endpoints
- Implemented gameplay submission data flow
- Integrated quiz results display in dashboard

### Morgan Crane (Member 1)
**Frontend:**
- Champions2.jsx - Noxus champions page (Urgot & Sivir)
- Quiz.jsx - Complete quiz system with session management and results
- Home.jsx - Landing page with region selection
- Navbar.jsx - Navigation with champion search dropdown
- Signup.jsx - Authentication pages
**Backend:**
- Express server setup (index.js)
- API routes (/getChampions, /quiz/*, /submissions/*, /auth/*)
- MongoDB connection and configuration
- Quiz session generation and scoring logic

**Shared:**
- Project architecture and routing
- API design and endpoint structure
- User authentication flow
- MongoDB data import and schema validation
- Project documentation


**Course:** SE/COM S 3190 – Construction of User Interfaces, Fall 2025  
**Team:** NM_16 - Morgan Crane & John Hartnett  
**Date:** December 2025