import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { CollegeProvider } from './context/CollegeContext';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import StudentManagementPage from './pages/StudentManagementPage';
import FacultyManagementPage from './pages/FacultyManagementPage';
import AttendancePage from './pages/AttendancePage';
import ResultsPage from './pages/ResultsPage';
import TimetablePage from './pages/TimetablePage';
import FeeManagementPage from './pages/FeeManagementPage';
import AssignmentsPage from './pages/AssignmentsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <CollegeProvider>
          <BrowserRouter>
            <Routes>
              {/* 1. Home */}
              <Route path="/" element={<HomePage />} />
              {/* 2. Login */}
              <Route path="/login" element={<LoginPage />} />
              {/* 3. Admin Dashboard */}
              <Route path="/admin" element={<AdminDashboard />} />
              {/* 4. Student Dashboard */}
              <Route path="/student" element={<StudentDashboard />} />
              {/* 5. Faculty Dashboard */}
              <Route path="/faculty" element={<FacultyDashboard />} />
              {/* 6. Student Management */}
              <Route path="/students" element={<StudentManagementPage />} />
              {/* 7. Faculty Management */}
              <Route path="/faculty-management" element={<FacultyManagementPage />} />
              {/* 8. Attendance */}
              <Route path="/attendance" element={<AttendancePage />} />
              {/* 9. Examination Results */}
              <Route path="/results" element={<ResultsPage />} />
              {/* 10. Timetable */}
              <Route path="/timetable" element={<TimetablePage />} />
              {/* 11. Fee Management */}
              <Route path="/fees" element={<FeeManagementPage />} />
              {/* 12. Assignments */}
              <Route path="/assignments" element={<AssignmentsPage />} />
              {/* 13. Announcements */}
              <Route path="/announcements" element={<AnnouncementsPage />} />
              {/* 14. About College */}
              <Route path="/about" element={<AboutPage />} />
              {/* 15. Contact Us */}
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </CollegeProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
