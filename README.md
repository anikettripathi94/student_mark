# 📚 Student Grade Tracker

A full-stack CRUD application built with **Node.js**, **Express**, and **MongoDB** to track student grades and calculate GPA.

---

## Features

| Action | Description |
|--------|-------------|
| **Create** | Add a subject with grade, credits, and semester |
| **Read** | Dashboard showing all subjects, GPA, credit total, and average |
| **Update** | Edit any subject's grade (re-grading support) |
| **Delete** | Drop/remove a course |

### 🎓 Automatic Calculations
- **GPA** (weighted by credit hours, 4.0 scale)
- **Letter Grade** (A/B/C/D/F)
- **Grade Points** per subject
- **Average Percentage** across all subjects

---

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Frontend:** Vanilla HTML/CSS/JS (served as static files)

---

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB running locally OR a MongoDB Atlas URI

### Installation

```bash
cd student-grade-tracker
npm install
```

### Configuration

Copy `.env.example` to `.env` and update if needed:

```bash
cp .env.example .env
```

```env
MONGO_URI=mongodb://localhost:27017/grade_tracker
PORT=3000
```

### Run

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

Visit **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/grades` | Get all grades + GPA summary |
| GET | `/api/grades/:id` | Get single grade |
| POST | `/api/grades` | Create new grade |
| PUT | `/api/grades/:id` | Update a grade |
| DELETE | `/api/grades/:id` | Delete a grade |

### POST/PUT Body Example

```json
{
  "subject": "Mathematics",
  "grade": 92,
  "credits": 4,
  "semester": "Spring 2025"
}
```

### GET Response Example

```json
{
  "success": true,
  "data": [...],
  "gpa": "3.75",
  "totalCredits": 15,
  "count": 5
}
```

---

## Grade Scale

| Grade | Range | Points |
|-------|-------|--------|
| A | 90–100 | 4.0 |
| B | 80–89  | 3.0 |
| C | 70–79  | 2.0 |
| D | 60–69  | 1.0 |
| F | 0–59   | 0.0 |
