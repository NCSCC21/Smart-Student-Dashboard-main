export const calculateAttendancePercentage = (attendanceRecords) => {
  if (attendanceRecords.length === 0) return 100
  const presentCount = attendanceRecords.filter(a => a.status === 'present').length
  return Math.round((presentCount / attendanceRecords.length) * 100)
}

export const calculateGPA = (marks) => {
  const gradePoints = {
    'A+': 4.0,
    A: 4.0,
    B: 3.0,
    C: 2.0,
    D: 1.0,
    F: 0.0,
  }

  if (marks.length === 0) return 0

  const totalPoints = marks.reduce((sum, mark) => {
    return sum + (gradePoints[mark.grade] || 0)
  }, 0)

  return (totalPoints / marks.length).toFixed(2)
}

export const getRecommendations = (studentData) => {
  const recommendations = []

  // Check attendance
  if (studentData.attendance < 75) {
    recommendations.push({
      type: 'attendance',
      severity: 'high',
      message: `Your attendance is ${studentData.attendance}%. You need to attend classes regularly to maintain eligibility.`,
      suggestedAction: 'Attend all upcoming classes and meet with your academic advisor.',
    })
  } else if (studentData.attendance < 85) {
    recommendations.push({
      type: 'attendance',
      severity: 'medium',
      message: `Your attendance is ${studentData.attendance}%. Try to improve it further.`,
      suggestedAction: 'Make an effort to attend all classes for the rest of the semester.',
    })
  }

  // Check weak subjects
  const weakSubjects = studentData.marks?.filter(m => {
    const gradeValue = getGradeValue(m.grade)
    return gradeValue < 2.0
  })

  if (weakSubjects && weakSubjects.length > 0) {
    weakSubjects.forEach(subject => {
      recommendations.push({
        type: 'academics',
        severity: 'high',
        message: `You're scoring poorly in ${subject.subjects?.name || 'a subject'}. Grade: ${subject.grade}`,
        suggestedAction: `Attend extra classes, form study groups, and meet your professor for guidance.`,
      })
    })
  }

  // Study hours recommendation
  const avgMarks = studentData.marks?.reduce((sum, m) => sum + (m.total_marks || 0), 0) / (studentData.marks?.length || 1)
  if (avgMarks < 60) {
    recommendations.push({
      type: 'study',
      severity: 'high',
      message: 'Your overall performance needs significant improvement.',
      suggestedAction: 'Dedicate at least 4-5 hours daily to studying. Use active learning techniques.',
    })
  } else if (avgMarks < 75) {
    recommendations.push({
      type: 'study',
      severity: 'medium',
      message: 'To improve your grades, increase your study time.',
      suggestedAction: 'Study 3-4 hours daily with focus on challenging topics.',
    })
  }

  return recommendations
}

const getGradeValue = (grade) => {
  const values = {
    'A+': 4.0,
    A: 4.0,
    B: 3.0,
    C: 2.0,
    D: 1.0,
    F: 0.0,
  }
  return values[grade] || 0
}

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-US', options)
}

export const formatTime = (timeString) => {
  if (!timeString) return ''
  const [hours, minutes] = timeString.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

export const getDayName = (day) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[day]
}

export const getTimetableByDay = (timetables, day) => {
  return timetables.filter(t => t.day_of_week === day).sort((a, b) => {
    return a.start_time.localeCompare(b.start_time)
  })
}

export const getStudentIdFromUserId = (profiles, userId) => {
  // This will be handled in the actual API call
  return null
}

export const isAssignmentDueSoon = (dueDate, daysThreshold = 3) => {
  const today = new Date()
  const due = new Date(dueDate)
  const diffTime = due - today
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays >= 0 && diffDays <= daysThreshold
}

export const hasLowAttendance = (percentage, threshold = 75) => {
  return percentage < threshold
}
