import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { studentService } from '../../services/api'
import Card from '../../components/Card'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function Skills() {
  const { user } = useAuth()
  const [skills, setSkills] = useState([])
  const [sports, setSports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user) return
        const student = await studentService.getStudentData(user.id)
        const skillsData = await studentService.getSkills(student.id)
        const sportsData = await studentService.getSportsActivities(student.id)
        setSkills(skillsData)
        setSports(sportsData)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  if (loading) return <LoadingSpinner />

  const proficiencyColors = {
    'Beginner': 'bg-blue-100 text-blue-800',
    'Intermediate': 'bg-yellow-100 text-yellow-800',
    'Advanced': 'bg-green-100 text-green-800',
    'Expert': 'bg-purple-100 text-purple-800',
  }

  const levelBadgeColors = {
    'School': 'bg-gray-200',
    'District': 'bg-blue-200',
    'State': 'bg-green-200',
    'National': 'bg-purple-200',
    'International': 'bg-red-200',
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">⭐ Skills & Sports</h2>

      {/* Skills */}
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-blue-600">Technical Skills</h3>
        {skills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map(skill => (
              <Card key={skill.id}>
                <p className="font-bold text-lg mb-2">{skill.skill_name}</p>
                <span className={`inline-block px-3 py-1 rounded text-sm font-semibold ${
                  proficiencyColors[skill.proficiency_level] || 'bg-gray-100'
                }`}>
                  {skill.proficiency_level}
                </span>
                {skill.verified_by_teacher && (
                  <p className="text-xs text-green-600 mt-2 font-semibold">✓ Verified</p>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gray-50">
            <p className="text-gray-600">No skills added yet</p>
          </Card>
        )}
      </div>

      {/* Sports */}
      <div>
        <h3 className="text-xl font-bold mb-4 text-purple-600">🏆 Sports Activities</h3>
        {sports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sports.map(sport => (
              <Card key={sport.id}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-lg">{sport.activity_name}</p>
                    <p className="text-sm text-gray-600">{sport.sport_type}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm font-semibold text-gray-800 ${
                    levelBadgeColors[sport.level] || 'bg-gray-200'
                  }`}>
                    {sport.level}
                  </span>
                </div>
                {sport.achievement_date && (
                  <p className="text-xs text-gray-600">
                    Achieved: {new Date(sport.achievement_date).toLocaleDateString()}
                  </p>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-gray-50">
            <p className="text-gray-600">No sports activities added yet</p>
          </Card>
        )}
      </div>
    </div>
  )
}
