import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { teacherService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import Alert from '../../components/Alert'

export default function TeacherMarks() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('')
  const [marks, setMarks] = useState({ assignment: '', midterm: '', final: '' })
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

        const uniqueSubjects = [...new Set(studentsData?.map(s => ({
          id: s.subject_id,
          name: s.subjects?.name
        })).map(s => JSON.stringify(s)))].map(s => JSON.parse(s))

        setSubjects(uniqueSubjects)
      } catch (error) {
        setError('Failed to load data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  const handleSubmit = async () => {
    if (!selectedStudent || !selectedSubject) {
      setError('Please select student and subject')
      return
    }

    try {
      setError('')
      setSuccess('')

      await teacherService.uploadMarks(
        selectedStudent,
        parseInt(selectedSubject),
        teacherData.id,
        {
          assignment: parseFloat(marks.assignment) || 0,
          midterm: parseFloat(marks.midterm) || 0,
          final: parseFloat(marks.final) || 0
        },
        2 // semester
      )

      setSuccess('Marks uploaded successfully!')
      setMarks({ assignment: '', midterm: '', final: '' })
      setSelectedStudent('')
      setSelectedSubject('')
    } catch (err) {
      setError(err.message || 'Failed to upload marks')
    }
  }

  if (loading) return <LoadingSpinner />

  const filteredStudents = selectedSubject
    ? students.filter(s => s.subject_id === parseInt(selectedSubject))
    : students

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">📝 Upload Marks</h2>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-2">Select Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value)
                setSelectedStudent('')
              }}
              className="w-full px-4 py-2 border rounded focus:outline-none"
            >
              <option value="">Select Subject</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Select Student</label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              disabled={!selectedSubject}
              className="w-full px-4 py-2 border rounded focus:outline-none disabled:opacity-50"
            >
              <option value="">Select Student</option>
              {filteredStudents.map(student => (
                <option key={student.student_id} value={student.student_id}>
                  {student.profiles?.first_name} {student.profiles?.last_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedStudent && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-bold mb-4">Enter Marks</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold mb-2">Assignment (out of 20)</label>
                <input
                  type="number"
                  value={marks.assignment}
                  onChange={(e) => setMarks({ ...marks, assignment: e.target.value })}
                  max="20"
                  className="w-full px-4 py-2 border rounded focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Midterm (out of 40)</label>
                <input
                  type="number"
                  value={marks.midterm}
                  onChange={(e) => setMarks({ ...marks, midterm: e.target.value })}
                  max="40"
                  className="w-full px-4 py-2 border rounded focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Final (out of 40)</label>
                <input
                  type="number"
                  value={marks.final}
                  onChange={(e) => setMarks({ ...marks, final: e.target.value })}
                  max="40"
                  className="w-full px-4 py-2 border rounded focus:outline-none"
                  placeholder="0"
                />
              </div>
            </div>

            <div className="mt-4 p-4 bg-blue-50 rounded">
              <p className="font-semibold">Total Marks: {
                (parseFloat(marks.assignment) || 0) + 
                (parseFloat(marks.midterm) || 0) + 
                (parseFloat(marks.final) || 0)
              }/100</p>
            </div>

            <button
              onClick={handleSubmit}
              className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition"
            >
              Upload Marks
            </button>
          </div>
        )}
      </Card>
    </div>
  )
}
