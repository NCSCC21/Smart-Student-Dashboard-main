import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { adminService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminDashboard() {
  const { user } = useAuth()
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await adminService.getAnalytics()
        setAnalytics(data)
      } catch (error) {
        console.error('Failed to fetch analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">📊 Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Total Students</p>
          <p className="text-3xl font-bold text-blue-600">{analytics?.totalStudents || 0}</p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Total Teachers</p>
          <p className="text-3xl font-bold text-green-600">{analytics?.totalTeachers || 0}</p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Avg CGPA</p>
          <p className="text-3xl font-bold text-purple-600">
            {(analytics?.avgCGPA || 0).toFixed(2)}
          </p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Avg Attendance</p>
          <p className="text-3xl font-bold text-orange-600">
            {(analytics?.avgAttendance || 0).toFixed(1)}%
          </p>
        </Card>
      </div>

      <Card>
        <h3 className="text-xl font-bold mb-4">⚙️ Management Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/admin/students" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded text-center transition">
            👥 Manage Students
          </a>
          <a href="/admin/teachers" className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded text-center transition">
            👨‍🏫 Manage Teachers
          </a>
          <a href="/admin/subjects" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded text-center transition">
            📚 Manage Subjects
          </a>
        </div>
      </Card>
    </div>
  )
}
