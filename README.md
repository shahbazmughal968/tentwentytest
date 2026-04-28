# Ticktock Timesheet App

Timesheet management demo app built with Next.js App Router, NextAuth credentials login, dashboard filtering, and CRUD-based weekly timesheet entries.

## Demo Credentials

Use these credentials on the login screen:

- Email: `john@ticktock.com`
- Password: `password123`

These are dummy credentials defined in `src/auth.ts`.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- NextAuth (credentials provider)
- Formik + Yup (forms and validation)

## Features Implemented

### 1) Authentication

- Credentials-based login with NextAuth.
- Protected app routes under `(app)` layout.
- Session-aware header with user name and logout.
- Mobile responsive header with:
  - Hamburger menu
  - Right sidebar drawer
  - Navigation + logout in drawer

### 2) Dashboard

- Pixel-aligned "Your Timesheets" table layout.
- Status filter (`Completed`, `Incomplete`, `Missing`).
- Date range filter (single control opens from/to date picker panel).
- Functional pagination:
  - Previous / Next
  - Dynamic page buttons
  - Rows-per-page selector
- Data fetched from dummy API endpoint.
- Error handling via toast notifications.

### 3) Timesheets (Weekly)

- UI implemented based on provided design:
  - Grouped day rows
  - Progress summary
  - Per-entry action menu (`Edit`, `Delete`)
  - `+ Add new task` row for each day
- Add/Edit uses the same dedicated modal component.
- Full API integration for CRUD:
  - Add entry
  - Edit entry
  - Delete entry
- Action loading states:
  - Spinner on add/edit submit
  - Row-level delete loading state
- Error handling via toast notifications.

## Project Structure

Main app and sections:

- `src/app/(app)/layout.tsx` - protected app layout + shared header usage
- `src/components/app-header.tsx` - desktop/mobile header + sidebar menu
- `src/components/logout-button.tsx` - logout action
- `src/components/toast.tsx` - reusable toast UI

Sections with UI + hook split:

- `src/sections/login-section/index.tsx` - login UI
- `src/sections/login-section/useLogin.tsx` - login integration + validation logic
- `src/sections/dashboard-section/index.tsx` - dashboard UI
- `src/sections/dashboard-section/useDashboard.tsx` - dashboard fetch/filter/pagination logic
- `src/sections/timesheet-section/index.tsx` - timesheet UI
- `src/sections/timesheet-section/useTimesheet.tsx` - timesheet CRUD/data logic
- `src/sections/timesheet-section/add-entry-modal.tsx` - add/edit modal component

Dummy API and store:

- `src/app/api/dashboard-timesheets/route.ts` - dashboard list endpoint
- `src/app/api/timesheets/route.ts` - timesheet `GET` and `POST`
- `src/app/api/timesheets/[id]/route.ts` - timesheet `PATCH` and `DELETE`
- `src/data/timesheet-store.ts` - in-memory data store for timesheet entries

## API Endpoints

### Dashboard API

- `GET /api/dashboard-timesheets`
  - Returns table data used by dashboard section.

### Timesheet API

- `GET /api/timesheets`
  - Returns weekly summary and entry list.
- `POST /api/timesheets`
  - Creates a new entry.
- `PATCH /api/timesheets/:id`
  - Updates an existing entry.
- `DELETE /api/timesheets/:id`
  - Deletes an entry.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open:

- `http://localhost:3000`

## Notes

- Data is currently dummy/in-memory for demo purposes.
- Timesheet CRUD data resets when the server restarts.
- `NEXTAUTH_SECRET` falls back to a local dev value if not set.
