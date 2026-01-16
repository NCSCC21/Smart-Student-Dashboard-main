import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'
import { formatTime, getTimetableByDay } from '../../utils/helpers'

export default function Timetable() {
  const { user } = useAuth()
  const [timetable, setTimetable] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        if (!user) return
        const student = await studentService.getStudentData(user.id)
        const data = await studentService.getTimetable(student.id)
        setTimetable(data)
      } catch (error) {
        console.error('Failed to fetch timetable:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTimetable()
  }, [user])

  if (loading) return <LoadingSpinner />

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">🕐 Timetable</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {days.map(day => {
          const dayClasses = getTimetableByDay(timetable, day)
          const isToday = day === today

          return (
            <Card key={day} className={isToday ? 'border-2 border-blue-600 bg-blue-50' : ''}>
              <h3 className={`text-xl font-bold mb-4 ${isToday ? 'text-blue-600' : ''}`}>
                {day} {isToday && '📍'}
              </h3>

              {dayClasses.length > 0 ? (
                <div className="space-y-3">
                  {dayClasses.map(session => (
                    <div key={session.id} className="p-3 bg-white rounded border border-gray-200">
                      <p className="font-semibold text-gray-800">{session.subjects?.name}</p>
                      <p className="text-sm text-gray-600">
                        {formatTime(session.start_time)} - {formatTime(session.end_time)}
                      </p>
                      <p className="text-sm text-gray-600">📍 {session.room_number}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No classes scheduled</p>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
