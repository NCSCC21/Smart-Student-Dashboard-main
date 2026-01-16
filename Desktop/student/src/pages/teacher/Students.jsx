import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { teacherService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function TeacherStudents() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        if (!user) return

        const teacher = await teacherService.getTeacherData(user.id)
        const studentsData = await teacherService.getAssignedStudents(teacher.id)
        setStudents(studentsData || [])
      } catch (error) {
        console.error('Failed to fetch students:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [user])

  if (loading) return <LoadingSpinner />

  const uniqueStudents = [...new Map(
    students.map(s => [s.student_id, s])
  ).values()]

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">👥 My Students</h2>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="pb-2 font-semibold">Student Name</th>
                <th className="pb-2 font-semibold">Email</th>
                <th className="pb-2 font-semibold">Phone</th>
                <th className="pb-2 font-semibold">Subjects</th>
              </tr>
            </thead>
            <tbody>
              {uniqueStudents.map((student) => {
                const subjects = students
                  .filter(s => s.student_id === student.student_id)
                  .map(s => s.subjects?.name)
                  .join(', ')

                return (
                  <tr key={student.student_id} className="border-b hover:bg-gray-50">
                    <td className="py-3 font-semibold">
                      {student.profiles?.first_name} {student.profiles?.last_name}
                    </td>
                    <td className="py-3">{student.profiles?.email}</td>
                    <td className="py-3">{student.profiles?.phone || '-'}</td>
                    <td className="py-3 text-sm">{subjects}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
