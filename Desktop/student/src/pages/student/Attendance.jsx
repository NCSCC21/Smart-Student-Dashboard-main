import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import { calculateAttendancePercentage, formatDate, hasLowAttendance } from '../../utils/helpers'

export default function Attendance() {
  const { user } = useAuth()
  const [attendance, setAttendance] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterSubject, setFilterSubject] = useState('all')
  const [subjects, setSubjects] = useState([])

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        if (!user) return

        const student = await studentService.getStudentData(user.id)
        const attendanceData = await studentService.getAttendance(student.id)
        const subjectsData = await studentService.getSubjects(student.id)

        setAttendance(attendanceData)
        setSubjects(subjectsData.map(s => s.subjects))
      } catch (error) {
        console.error('Failed to fetch attendance:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAttendance()
  }, [user])

  if (loading) return <LoadingSpinner />

  const filtered = filterSubject === 'all' 
    ? attendance 
    : attendance.filter(a => a.subject_id === parseInt(filterSubject))

  const attendanceBySubject = {}
  subjects.forEach(subject => {
    const subjectAttendance = attendance.filter(a => a.subject_id === subject.id)
    if (subjectAttendance.length > 0) {
      const present = subjectAttendance.filter(a => a.status === 'present').length
      attendanceBySubject[subject.code] = {
        name: subject.name,
        percentage: Math.round((present / subjectAttendance.length) * 100),
        total: subjectAttendance.length,
        present: present,
      }
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">📋 Attendance</h2>

      {/* Summary by Subject */}
      <Card className="mb-6">
        <h3 className="text-xl font-bold mb-4">Summary by Subject</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(attendanceBySubject).map(([code, data]) => (
            <div key={code} className={`p-4 rounded border-l-4 ${
              hasLowAttendance(data.percentage) ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50'
            }`}>
              <p className="font-semibold text-gray-800">{data.name}</p>
              <p className={`text-2xl font-bold mt-2 ${
                hasLowAttendance(data.percentage) ? 'text-red-600' : 'text-green-600'
              }`}>
                {data.percentage}%
              </p>
              <p className="text-xs text-gray-600 mt-1">{data.present}/{data.total} classes</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Filter */}
      <div className="mb-4">
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="all">All Subjects</option>
          {subjects.map(s => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Detailed Records */}
      <Card>
        <h3 className="text-xl font-bold mb-4">Attendance Records</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="pb-2 font-semibold">Date</th>
                <th className="pb-2 font-semibold">Subject</th>
                <th className="pb-2 font-semibold">Status</th>
                <th className="pb-2 font-semibold">Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(record => (
                <tr key={record.id} className="border-b hover:bg-gray-50">
                  <td className="py-2">{formatDate(record.attendance_date)}</td>
                  <td className="py-2">{record.subjects?.name}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded text-white text-sm font-semibold ${
                      record.status === 'present' ? 'bg-green-600' :
                      record.status === 'late' ? 'bg-yellow-600' : 'bg-red-600'
                    }`}>
                      {record.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-2 text-gray-600">{record.remarks || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
