import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function Marks() {
  const { user } = useAuth()
  const [marks, setMarks] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterSemester, setFilterSemester] = useState('all')

  useEffect(() => {
    const fetchMarks = async () => {
      try {
        if (!user) return
        const marksData = await studentService.getMarks(user.id)
        setMarks(marksData)
      } catch (error) {
        console.error('Failed to fetch marks:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMarks()
  }, [user])

  if (loading) return <LoadingSpinner />

  const semesters = [...new Set(marks.map(m => m.semester))]
  const filtered = filterSemester === 'all' 
    ? marks 
    : marks.filter(m => m.semester === parseInt(filterSemester))

  const getGradeColor = (grade) => {
    if (grade === 'A+') return 'bg-green-600'
    if (grade === 'A') return 'bg-green-500'
    if (grade === 'B') return 'bg-blue-500'
    if (grade === 'C') return 'bg-yellow-500'
    if (grade === 'D') return 'bg-orange-500'
    return 'bg-red-500'
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">📈 Marks & Grades</h2>

      <div className="mb-4">
        <select
          value={filterSemester}
          onChange={(e) => setFilterSemester(e.target.value)}
          className="px-4 py-2 border rounded focus:outline-none"
        >
          <option value="all">All Semesters</option>
          {semesters.map(sem => (
            <option key={sem} value={sem}>Semester {sem}</option>
          ))}
        </select>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="pb-2 font-semibold">Subject</th>
                <th className="pb-2 font-semibold">Assignment</th>
                <th className="pb-2 font-semibold">Midterm</th>
                <th className="pb-2 font-semibold">Final</th>
                <th className="pb-2 font-semibold">Total</th>
                <th className="pb-2 font-semibold">Grade</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(mark => (
                <tr key={mark.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-semibold">{mark.subjects?.name}</td>
                  <td className="py-3">{mark.assignment_marks || '-'}</td>
                  <td className="py-3">{mark.midterm_marks || '-'}</td>
                  <td className="py-3">{mark.final_marks || '-'}</td>
                  <td className="py-3 font-semibold">{mark.total_marks}</td>
                  <td className="py-3">
                    <span className={`px-3 py-1 rounded text-white text-sm font-bold ${getGradeColor(mark.grade)}`}>
                      {mark.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
