# Vishnu Engineering College — College Management System Website

A modern, responsive **15-page College Management System website** built with **React.js, Vite, CSS, Lucide Icons, and Recharts** in a navy blue, white, and purple theme (with Light & Dark mode support).

Every page, button, modal, search bar, filter, chart, receipt print, and CSV export works **immediately in the browser** using realistic sample data stored in `localStorage`.

---

## All 15 Included Pages

1. **Home** (`/`) — Branding, logo placeholder, hero, quick portal links, departments, announcements, contact info
2. **Login** (`/login`) — Role-based login for **Admin**, **Student**, and **Faculty** with demo autofill
3. **Admin Dashboard** (`/admin`) — Total students, faculty, departments, attendance, exam & fee charts (Recharts)
4. **Student Dashboard** (`/student`) — Profile, attendance, exam results, class timetable, assignments, fee status, notices
5. **Faculty Dashboard** (`/faculty`) — Profile, assigned subjects, quick attendance/marks links, today's timetable
6. **Student Management** (`/students`) — Full Add/Edit/Delete CRUD, search, department/year filter, profile view, CSV export
7. **Faculty Management** (`/faculty-management`) — Full Add/Edit/Delete CRUD cards, department filter, subjects, CSV export
8. **Attendance** (`/attendance`) — Date & subject selector, Present/Absent/Late marking, bulk actions, live trend chart
9. **Examination Results** (`/results`) — Gradebook table, Upload/Edit marks modal, auto grade calculation, print & CSV export
10. **Timetable** (`/timetable`) — Switchable weekly department grids (CSE, ECE, IT), click any period to edit, print view
11. **Fee Management** (`/fees`) — KPIs, status filters, **Pay Now** simulation, printable digital receipts, create invoice, CSV export
12. **Assignments** (`/assignments`) — Filter tabs, create assignment, submit work, faculty grading modal
13. **Announcements** (`/announcements`) — Category filters, search, post notice modal, delete notice
14. **About College** (`/about`) — Vision, mission, campus facilities, stats, and engineering departments
15. **Contact Us** (`/contact`) — Contact cards, department directory, and interactive inquiry form

---

## How to Run Locally in VS Code (Windows)

Open PowerShell in VS Code and run:

```powershell
cd C:\Users\vahid\.gemini\antigravity\scratch\vishnu-college-management
npm install
npm run dev
```

Your browser will open automatically at **`http://localhost:5173`**.

*(No Python or MySQL setup is needed to view and demonstrate the complete website!)*
