import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import Alert from '../../components/Alert'
import LoadingSpinner from '../../components/LoadingSpinner'
import { calculateGPA, getRecommendations, hasLowAttendance } from '../../utils/helpers'

export default function StudentDashboard() {
  const { user, profile } = useAuth()
  const [studentData, setStudentData] = useState(null)
  const [attendance, setAttendance] = useState([])
  const [marks, setMarks] = useState([])
  const [notifications, setNotifications] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (!user) return

        // Get student data
        const student = await studentService.getStudentData(user.id)
        setStudentData(student)

        // Get attendance
        const attendanceData = await studentService.getAttendance(student.id)
        setAttendance(attendanceData)

        // Get marks
        const marksData = await studentService.getMarks(student.id)
        setMarks(marksData)

        // Get notifications
        const notificationsData = await studentService.getNotifications(student.id)
        setNotifications(notificationsData)

        // Get recommendations
        const recs = getRecommendations({
          attendance: Math.round((attendanceData.filter(a => a.status === 'present').length / attendanceData.length) * 100),
          marks: marksData,
        })
        setRecommendations(recs)

        // Subscribe to realtime notifications
        const subscription = studentService.subscribeToNotifications(student.id, (newNotification) => {
          setNotifications(prev => [newNotification, ...prev])
        })

        return () => {
          subscription.unsubscribe()
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [user])

  if (loading) return <LoadingSpinner />

  const attendancePercentage =
    attendance.length > 0
      ? Math.round((attendance.filter(a => a.status === 'present').length / attendance.length) * 100)
      : 100

  const gpa = calculateGPA(marks)
  const recentNotifications = notifications.slice(0, 5)

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Welcome, {profile?.first_name}! 👋</h2>

      {error && <Alert type="error" message={error} />}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="text-center">
          <p className="text-gray-600 text-sm">CGPA</p>
          <p className="text-3xl font-bold text-blue-600">{gpa}</p>
        </Card>

        <Card className={`text-center ${hasLowAttendance(attendancePercentage) ? 'border-2 border-red-500' : ''}`}>
          <p className="text-gray-600 text-sm">Attendance</p>
          <p className={`text-3xl font-bold ${hasLowAttendance(attendancePercentage) ? 'text-red-600' : 'text-green-600'}`}>
            {attendancePercentage}%
          </p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Total Subjects</p>
          <p className="text-3xl font-bold text-purple-600">{new Set(marks.map(m => m.subject_id)).size}</p>
        </Card>

        <Card className="text-center">
          <p className="text-gray-600 text-sm">Pending Alerts</p>
          <p className="text-3xl font-bold text-orange-600">{notifications.filter(n => !n.is_read).length}</p>
        </Card>
      </div>

      {/* Alerts and Recommendations */}
      {recommendations.length > 0 && (
        <Card className="mb-6">
          <h3 className="text-xl font-bold mb-4 text-blue-600">📌 Recommendations</h3>
          <div className="space-y-3">
            {recommendations.map((rec, idx) => (
              <div key={idx} className={`p-3 rounded border-l-4 ${
                rec.severity === 'high' ? 'border-red-500 bg-red-50' : 'border-yellow-500 bg-yellow-50'
              }`}>
                <p className="font-semibold text-gray-800">{rec.message}</p>
                <p className="text-sm text-gray-600 mt-1">💡 {rec.suggestedAction}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Notifications */}
      {recentNotifications.length > 0 && (
        <Card className="mb-6">
          <h3 className="text-xl font-bold mb-4 text-blue-600">🔔 Recent Notifications</h3>
          <div className="space-y-3">
            {recentNotifications.map(notif => (
              <div key={notif.id} className={`p-3 rounded ${notif.is_read ? 'bg-gray-50' : 'bg-blue-50 border-l-4 border-blue-500'}`}>
                <p className="font-semibold text-gray-800">{notif.title}</p>
                <p className="text-sm text-gray-600">{notif.message}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Marks */}
      {marks.length > 0 && (
        <Card>
          <h3 className="text-xl font-bold mb-4 text-blue-600">📊 Recent Marks</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-2 font-semibold">Subject</th>
                  <th className="pb-2 font-semibold">Grade</th>
                  <th className="pb-2 font-semibold">Total Marks</th>
                </tr>
              </thead>
              <tbody>
                {marks.slice(0, 5).map(mark => (
                  <tr key={mark.id} className="border-b hover:bg-gray-50">
                    <td className="py-2">{mark.subjects?.name}</td>
                    <td className="py-2">
                      <span className={`px-2 py-1 rounded text-white text-sm ${
                        mark.grade === 'A+' ? 'bg-green-600' : 
                        mark.grade === 'A' ? 'bg-green-500' :
                        mark.grade === 'B' ? 'bg-blue-500' :
                        mark.grade === 'C' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}>
                        {mark.grade}
                      </span>
                    </td>
                    <td className="py-2 font-semibold">{mark.total_marks}</td>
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
