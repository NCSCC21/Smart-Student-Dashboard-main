import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { teacherService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import Alert from '../../components/Alert'
import { formatDate } from '../../utils/helpers'

export default function MarkAttendance() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [attendance, setAttendance] = useState({})
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedSubject, setSelectedSubject] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [subjects, setSubjects] = useState([])
  const [teacherData, setTeacherData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user) return

        const teacher = await teacherService.getTeacherData(user.id)
        setTeacherData(teacher)
        const studentsData = await teacherService.getAssignedStudents(teacher.id)
        setStudents(studentsData || [])

        // Extract unique subjects
        const uniqueSubjects = [...new Set(studentsData?.map(s => ({
          id: s.subject_id,
          name: s.subjects?.name
        })).map(s => JSON.stringify(s)))].map(s => JSON.parse(s))

        setSubjects(uniqueSubjects)
      } catch (error) {
        setError('Failed to load students')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  const handleAttendanceChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }))
  }

  const handleSubmit = async () => {
    if (!selectedSubject || !selectedDate) {
      setError('Please select both subject and date')
      return
    }

    try {
      setError('')
      setSuccess('')

      const attendanceRecords = Object.entries(attendance).map(([studentId, status]) => ({
        student_id: studentId,
        status,
        date: selectedDate,
        subject_id: parseInt(selectedSubject)
      }))

      // Submit each attendance record
      for (const record of attendanceRecords) {
        await teacherService.markAttendance(
          record.student_id,
          record.subject_id,
          teacherData.id,
          record.date,
          record.status
        )
      }

      setSuccess(`Attendance marked for ${attendanceRecords.length} students`)
      setAttendance({})
    } catch (err) {
      setError(err.message || 'Failed to mark attendance')
    }
  }

  if (loading) return <LoadingSpinner />

  const filteredStudents = selectedSubject
    ? students.filter(s => s.subject_id === parseInt(selectedSubject))
    : students

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">✓ Mark Attendance</h2>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <Card className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block font-semibold mb-2">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none"
            >
              <option value="">Select Subject</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border rounded focus:outline-none"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleSubmit}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
            >
              Submit Attendance
            </button>
          </div>
        </div>
      </Card>

      {selectedSubject && (
        <Card>
          <h3 className="font-bold mb-4">Students - {subjects.find(s => s.id === parseInt(selectedSubject))?.name}</h3>
          <div className="space-y-3">
            {filteredStudents.map(student => (
              <div key={student.student_id} className="flex items-center justify-between p-3 border rounded">
                <div>
                  <p className="font-semibold">
                    {student.profiles?.first_name} {student.profiles?.last_name}
                  </p>
                  <p className="text-sm text-gray-600">{student.profiles?.email}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleAttendanceChange(student.student_id, 'present')}
                    className={`px-4 py-2 rounded font-semibold transition ${
                      attendance[student.student_id] === 'present'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 hover:bg-green-200'
                    }`}
                  >
                    Present
                  </button>

                  <button
                    onClick={() => handleAttendanceChange(student.student_id, 'late')}
                    className={`px-4 py-2 rounded font-semibold transition ${
                      attendance[student.student_id] === 'late'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-gray-200 hover:bg-yellow-200'
                    }`}
                  >
                    Late
                  </button>

                  <button
                    onClick={() => handleAttendanceChange(student.student_id, 'absent')}
                    className={`px-4 py-2 rounded font-semibold transition ${
                      attendance[student.student_id] === 'absent'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-200 hover:bg-red-200'
                    }`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
