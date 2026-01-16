import React, { useEffect, useState } from 'react'
import { adminService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function ManageStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await adminService.getAllStudents()
        setStudents(data || [])
      } catch (error) {
        console.error('Failed to fetch students:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">👥 Manage Students</h2>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="pb-2 font-semibold">Name</th>
                <th className="pb-2 font-semibold">Email</th>
                <th className="pb-2 font-semibold">Admission No.</th>
                <th className="pb-2 font-semibold">Semester</th>
                <th className="pb-2 font-semibold">CGPA</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-semibold">
                    {student.profiles?.first_name} {student.profiles?.last_name}
                  </td>
                  <td className="py-3">{student.profiles?.email}</td>
                  <td className="py-3">{student.admission_number}</td>
                  <td className="py-3">{student.semester}</td>
                  <td className="py-3 font-semibold">{student.cgpa.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
