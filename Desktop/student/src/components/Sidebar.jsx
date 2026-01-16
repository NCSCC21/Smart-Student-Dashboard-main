import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { userRole } = useAuth()
  const location = useLocation()

  const getNavItems = () => {
    if (userRole === 'student') {
      return [
        { path: '/student/dashboard', label: '📊 Dashboard', icon: '📊' },
        { path: '/student/attendance', label: '📋 Attendance', icon: '📋' },
        { path: '/student/marks', label: '📈 Marks', icon: '📈' },
        { path: '/student/assignments', label: '📝 Assignments', icon: '📝' },
        { path: '/student/timetable', label: '🕐 Timetable', icon: '🕐' },
        { path: '/student/chat', label: '💬 Chat', icon: '💬' },
        { path: '/student/skills', label: '⭐ Skills', icon: '⭐' },
        { path: '/student/sports', label: '🏆 Sports', icon: '🏆' },
      ]
    } else if (userRole === 'teacher') {
      return [
        { path: '/teacher/dashboard', label: '📊 Dashboard', icon: '📊' },
        { path: '/teacher/attendance', label: '✓ Mark Attendance', icon: '✓' },
        { path: '/teacher/marks', label: '📝 Upload Marks', icon: '📝' },
        { path: '/teacher/students', label: '👥 My Students', icon: '👥' },
        { path: '/teacher/assignments', label: '📋 Assignments', icon: '📋' },
        { path: '/teacher/chat', label: '💬 Chat', icon: '💬' },
      ]
    } else if (userRole === 'admin') {
      return [
        { path: '/admin/dashboard', label: '📊 Dashboard', icon: '📊' },
        { path: '/admin/students', label: '👥 Students', icon: '👥' },
        { path: '/admin/teachers', label: '👨‍🏫 Teachers', icon: '👨‍🏫' },
        { path: '/admin/subjects', label: '📚 Subjects', icon: '📚' },
        { path: '/admin/assignments', label: '📋 Assignments', icon: '📋' },
        { path: '/admin/analytics', label: '📊 Analytics', icon: '📊' },
      ]
    }
    return []
  }

  const navItems = getNavItems()
  const isActive = (path) => location.pathname === path

  return (
    <div className="bg-gray-800 text-white h-screen w-64 p-4 shadow-lg fixed left-0 top-16 overflow-y-auto">
      <nav className="space-y-2">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded transition ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700 text-gray-100'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
