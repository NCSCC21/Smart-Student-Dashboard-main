import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import { formatDate, isAssignmentDueSoon } from '../../utils/helpers'

export default function Assignments() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        if (!user) return
        const student = await studentService.getStudentData(user.id)
        const data = await studentService.getAssignments(student.id)
        setAssignments(data)
      } catch (error) {
        console.error('Failed to fetch assignments:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAssignments()
  }, [user])

  if (loading) return <LoadingSpinner />

  const pending = assignments.filter(a => new Date(a.due_date) >= new Date())
  const completed = assignments.filter(a => new Date(a.due_date) < new Date())

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">📝 Assignments</h2>

      {/* Pending Assignments */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4 text-blue-600">📌 Pending Assignments</h3>
        {pending.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pending.map(assignment => (
              <Card key={assignment.id} className={isAssignmentDueSoon(assignment.due_date) ? 'border-2 border-red-500' : ''}>
                <h4 className="font-bold text-lg mb-2">{assignment.title}</h4>
                <p className="text-gray-700 mb-3 text-sm">{assignment.description}</p>
                <p className="text-sm text-gray-600">
                  <strong>Subject:</strong> {assignment.subjects?.name}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Max Marks:</strong> {assignment.max_marks}
                </p>
                <p className={`text-sm font-semibold mt-2 ${
                  isAssignmentDueSoon(assignment.due_date) ? 'text-red-600' : 'text-green-600'
                }`}>
                  Due: {formatDate(assignment.due_date)}
                </p>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-green-50 text-green-700">
            <p>✅ No pending assignments. Great job!</p>
          </Card>
        )}
      </div>

      {/* Completed Assignments */}
      {completed.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-gray-600">✓ Past Assignments</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {completed.map(assignment => (
              <Card key={assignment.id} className="bg-gray-50">
                <h4 className="font-bold text-lg mb-2 text-gray-700">{assignment.title}</h4>
                <p className="text-gray-600 mb-3 text-sm line-through">{assignment.description}</p>
                <p className="text-sm text-gray-600">
                  <strong>Subject:</strong> {assignment.subjects?.name}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Due: {formatDate(assignment.due_date)}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
