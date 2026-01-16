import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { teacherService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function TeacherDashboard() {
  const { user, profile } = useAuth()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (!user) return

        const teacher = await teacherService.getTeacherData(user.id)
        const studentsData = await teacherService.getAssignedStudents(teacher.id)

        setStudents(studentsData || [])

        // Calculate stats
        const uniqueStudents = new Set(studentsData?.map(s => s.student_id)).size
        setStats({
          totalStudents: uniqueStudents,
          totalSubjects: new Set(studentsData?.map(s => s.subjects?.id)).size,
        })
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Welcome, {profile?.first_name}! 👋</h2>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="text-center">
          <p className="text-gray-600 text-sm">Total Students</p>
          <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Teaching Subjects</p>
          <p className="text-3xl font-bold text-purple-600">{stats.totalSubjects}</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mb-6">
        <h3 className="text-xl font-bold mb-4">📌 Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/teacher/attendance" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded text-center transition">
            ✓ Mark Attendance
          </a>
          <a href="/teacher/marks" className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded text-center transition">
            📝 Upload Marks
          </a>
          <a href="/teacher/students" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded text-center transition">
            👥 View Students
          </a>
        </div>
      </Card>

      {/* Recent Students */}
      {students.length > 0 && (
        <Card>
          <h3 className="text-xl font-bold mb-4">👥 Your Students</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-2 font-semibold">Student Name</th>
                  <th className="pb-2 font-semibold">Email</th>
                  <th className="pb-2 font-semibold">Subjects</th>
                </tr>
              </thead>
              <tbody>
                {students.slice(0, 5).map((student, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-2">
                      {student.profiles?.first_name} {student.profiles?.last_name}
                    </td>
                    <td className="py-2">{student.profiles?.email}</td>
                    <td className="py-2">{student.subjects?.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}
