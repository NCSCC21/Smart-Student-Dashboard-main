import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import LoadingSpinner from './components/LoadingSpinner'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

// Auth Pages
import Login from './pages/Login'

// Student Pages
import StudentDashboard from './pages/student/Dashboard'
import Attendance from './pages/student/Attendance'
import Marks from './pages/student/Marks'
import Assignments from './pages/student/Assignments'
import Timetable from './pages/student/Timetable'
import StudentChat from './pages/student/Chat'
import Skills from './pages/student/Skills'

// Teacher Pages
import TeacherDashboard from './pages/teacher/Dashboard'
import TeacherAttendance from './pages/teacher/Attendance'
import TeacherMarks from './pages/teacher/Marks'
import TeacherStudents from './pages/teacher/Students'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminStudents from './pages/admin/Students'

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, userRole, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

// Dashboard Router (shows sidebar)
function DashboardLayout({ children }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 ml-64 mt-16 bg-gray-100 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const { isAuthenticated, userRole, loading } = useAuth()

  if (loading) return <LoadingSpinner />

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Default Route */}
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />}
        />

        {/* Dashboard Route (redirects based on role) */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              userRole === 'student' ? (
                <Navigate to="/student/dashboard" replace />
              ) : userRole === 'teacher' ? (
                <Navigate to="/teacher/dashboard" replace />
              ) : userRole === 'admin' ? (
                <Navigate to="/admin/dashboard" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Student Routes */}
        <Route
          path="/student/dashboard"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <StudentDashboard />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/attendance"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Attendance />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/marks"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Marks />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/assignments"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Assignments />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/timetable"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Timetable />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/chat"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <StudentChat />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/skills"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Skills />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/student/sports"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="student">
                <Skills />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher/dashboard"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="teacher">
                <TeacherDashboard />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/teacher/attendance"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="teacher">
                <TeacherAttendance />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/teacher/marks"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="teacher">
                <TeacherMarks />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/teacher/students"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="teacher">
                <TeacherStudents />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />
        <Route
          path="/admin/students"
          element={
            <DashboardLayout>
              <ProtectedRoute requiredRole="admin">
                <AdminStudents />
              </ProtectedRoute>
            </DashboardLayout>
          }
        />

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}
