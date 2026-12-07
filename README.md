# StructSpare

## Project Overview
StructSpare helps developers keep coding-interview questions and problem-solving patterns organized.
It brings revision history and effort-aware prioritization together so important questions are easier to revisit.
This development-phase backend builds a smart DSA revision tracker with Node.js, Express, MongoDB, Mongoose, and Zod.

## Core Engineering Logic
The revision queue computes a live priority score for each question:

`Score = daysAgo + (effortLevel * 5)`

`daysAgo` is the whole number of days since `lastRevisedAt`; `effortLevel` ranges from 1 to 3. Higher scores appear earlier in the queue. The score is calculated when the queue is read instead of being stored in MongoDB because `daysAgo` changes as time passes. Computing it live keeps the queue current without scheduled updates or stale stored scores.

## Architecture & Key Decisions
The backend follows a 3-layer pattern: **Routes -> Middlewares/Zod -> Controllers -> Services -> Repositories**. Routes define the API surface, middleware validates request data with Zod, controllers handle HTTP input/output, services contain application logic, and repositories perform Mongoose data access.

Revision writes update the question's revision fields and increment `revisionCount` atomically. The repository uses Mongoose's `_id`-scoped `findByIdAndUpdate` (the find-and-update operation) with `$inc: { revisionCount: 1 }`, avoiding a separate read-modify-write sequence for the counter.

## Build Progress (Checklist)
- [x] Express + MongoDB setup
- [x] Zod request validation
- [x] Question creation
- [x] Dynamic priority queue sorting & pattern filter
- [x] Atomic revision tracking
- [ ] User authentication with JWT
- [ ] React + Tailwind CSS frontend

## Implemented API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/v1/healthcheck` | Returns a server health-check response. |
| `POST` | `/api/v1/questions/add` | Validates and creates a question. |
| `GET` | `/api/v1/questions/queue` | Returns the owner's revision queue, sorted by live priority score; accepts an optional `pattern` query filter. |
| `PATCH` | `/api/v1/questions/:id/revise` | Updates revision details and atomically increments the revision count. |

The question routes currently use a placeholder protection middleware; JWT authentication is upcoming.

## Local Setup
1. Clone the repository:
   ```powershell
   git clone https://github.com/YOUR_GITHUB_USERNAME/structspare.git
   Set-Location .\structspare
   Set-Location .\server
   ```
2. Install backend dependencies:
   ```powershell
   npm install
   ```
3. Create the backend environment file from the safe example and set `MONGODB_URI` to your local MongoDB connection:
   ```powershell
   Copy-Item ..\.env.example .\.env
   notepad .\.env
   ```
4. Start the development server:
   ```powershell
   npm run dev
   ```

## Publish to GitHub (PowerShell)
Run these commands from the repository root. The local Git repository already exists; these commands prepare its first GitHub push. Ensure `gh auth login` has been completed first.

```powershell
Set-Location 'C:\Users\prins\Desktop\Struct Spare'

# The repository currently uses "master"; publish it as "main".
git branch -M main

# Confirm the local environment file is ignored before staging anything.
git check-ignore -v server/.env
if ($LASTEXITCODE -ne 0) { throw 'server/.env is not ignored; stop before staging.' }

git add --all
git status --short
git commit -m "chore: prepare StructSpare repository"

gh repo create structspare --public --description "A smart DSA and pattern revision tracker built with Node.js, Express, MongoDB, Mongoose, and Zod" --source . --remote origin
gh repo edit structspare --add-topic nodejs --add-topic express --add-topic mongodb --add-topic mongoose --add-topic zod
git push --set-upstream origin main
```
