import { supabase } from './supabaseClient'

// ========== AUTHENTICATION ==========
export const authService = {
  async signup(email, password, userRole, firstName, lastName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    if (error) throw error

    // Create profile
    if (data.user) {
      const profileError = await supabase
        .from('profiles')
        .insert([
          {
            id: data.user.id,
            role: userRole,
            first_name: firstName,
            last_name: lastName,
            email,
          },
        ])
      if (profileError) throw profileError
    }
    return data
  },

  async login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    return data
  },

  async logout() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  async getCurrentUser() {
    const { data } = await supabase.auth.getSession()
    return data.session?.user || null
  },

  async getUserProfile(userId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (error) throw error
    return data
  },
}

// ========== STUDENT SERVICES ==========
export const studentService = {
  async getStudentData(userId) {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) throw error
    return data
  },

  async getAttendance(studentId) {
    const { data, error } = await supabase
      .from('attendance')
      .select(`
        *,
        subjects(name, code)
      `)
      .eq('student_id', studentId)
      .order('attendance_date', { ascending: false })
    if (error) throw error
    return data
  },

  async getAttendancePercentage(studentId, subjectId = null) {
    let query = supabase
      .from('attendance')
      .select('status')
      .eq('student_id', studentId)

    if (subjectId) {
      query = query.eq('subject_id', subjectId)
    }

    const { data, error } = await query
    if (error) throw error

    if (data.length === 0) return 100

    const presentCount = data.filter(a => a.status === 'present').length
    return Math.round((presentCount / data.length) * 100)
  },

  async getMarks(studentId) {
    const { data, error } = await supabase
      .from('marks')
      .select(`
        *,
        subjects(name, code)
      `)
      .eq('student_id', studentId)
      .order('semester', { ascending: false })
    if (error) throw error
    return data
  },

  async getGPA(studentId) {
    const { data, error } = await supabase
      .from('students')
      .select('cgpa')
      .eq('id', studentId)
      .single()
    if (error) throw error
    return data.cgpa
  },

  async getSubjects(studentId) {
    const { data, error } = await supabase
      .from('student_subjects')
      .select(`
        *,
        subjects(id, name, code, credits)
      `)
      .eq('student_id', studentId)
    if (error) throw error
    return data
  },

  async getAssignments(studentId) {
    const { data: subjects, error: subError } = await supabase
      .from('student_subjects')
      .select('subject_id')
      .eq('student_id', studentId)
    if (subError) throw subError

    const subjectIds = subjects.map(s => s.subject_id)

    const { data, error } = await supabase
      .from('assignments')
      .select(`
        *,
        subjects(name, code)
      `)
      .in('subject_id', subjectIds)
      .order('due_date', { ascending: true })
    if (error) throw error
    return data
  },

  async getTimetable(studentId) {
    const { data: subjects, error: subError } = await supabase
      .from('student_subjects')
      .select('subject_id')
      .eq('student_id', studentId)
    if (subError) throw subError

    const subjectIds = subjects.map(s => s.subject_id)

    const { data, error } = await supabase
      .from('timetables')
      .select(`
        *,
        subjects(name, code)
      `)
      .in('subject_id', subjectIds)
      .order('day_of_week, start_time')
    if (error) throw error
    return data
  },

  async getNotifications(studentId) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  },

  async markNotificationAsRead(notificationId) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)
    if (error) throw error
  },

  async getSkills(studentId) {
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .eq('student_id', studentId)
    if (error) throw error
    return data
  },

  async getSportsActivities(studentId) {
    const { data, error } = await supabase
      .from('sports_activities')
      .select('*')
      .eq('student_id', studentId)
    if (error) throw error
    return data
  },

  subscribeToNotifications(studentId, callback) {
    return supabase
      .channel(`student-notifications-${studentId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `student_id=eq.${studentId}`,
        },
        (payload) => callback(payload.new)
      )
      .subscribe()
  },
}

// ========== TEACHER SERVICES ==========
export const teacherService = {
  async getTeacherData(userId) {
    const { data, error } = await supabase
      .from('teachers')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) throw error
    return data
  },

  async getAssignedStudents(teacherId) {
    const { data, error } = await supabase
      .from('teacher_subjects')
      .select(`
        *,
        subjects(id, name, code)
      `)
      .eq('teacher_id', teacherId)
    if (error) throw error

    const subjectIds = data.map(ts => ts.subject_id)

    const { data: students, error: studentError } = await supabase
      .from('student_subjects')
      .select(`
        student_id,
        students(id, user_id),
        profiles!students(first_name, last_name, email)
      `)
      .in('subject_id', subjectIds)
    if (studentError) throw studentError

    return students
  },

  async markAttendance(studentId, subjectId, teacherId, date, status, remarks = null) {
    const { error } = await supabase
      .from('attendance')
      .insert([
        {
          student_id: studentId,
          subject_id: subjectId,
          teacher_id: teacherId,
          attendance_date: date,
          status,
          remarks,
        },
      ])
    if (error) throw error
  },

  async updateAttendance(attendanceId, status, remarks = null) {
    const { error } = await supabase
      .from('attendance')
      .update({ status, remarks })
      .eq('id', attendanceId)
    if (error) throw error
  },

  async uploadMarks(studentId, subjectId, teacherId, marks, semester) {
    const total = (marks.assignment || 0) + (marks.midterm || 0) + (marks.final || 0)
    let grade = 'F'
    if (total >= 90) grade = 'A+'
    else if (total >= 80) grade = 'A'
    else if (total >= 70) grade = 'B'
    else if (total >= 60) grade = 'C'
    else if (total >= 50) grade = 'D'

    const { error } = await supabase
      .from('marks')
      .upsert([
        {
          student_id: studentId,
          subject_id: subjectId,
          teacher_id: teacherId,
          assignment_marks: marks.assignment,
          midterm_marks: marks.midterm,
          final_marks: marks.final,
          total_marks: total,
          grade,
          semester,
        },
      ])
    if (error) throw error
  },

  async sendAlert(studentId, title, message) {
    const { error } = await supabase
      .from('notifications')
      .insert([
        {
          student_id: studentId,
          type: 'alert',
          title,
          message,
        },
      ])
    if (error) throw error
  },

  async getStudentMarks(studentId, subjectId) {
    const { data, error } = await supabase
      .from('marks')
      .select('*')
      .eq('student_id', studentId)
      .eq('subject_id', subjectId)
    if (error) throw error
    return data[0] || null
  },

  async getStudentAttendance(studentId, subjectId) {
    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('student_id', studentId)
      .eq('subject_id', subjectId)
    if (error) throw error
    return data
  },
}

// ========== ADMIN SERVICES ==========
export const adminService = {
  async getAllStudents() {
    const { data, error } = await supabase
      .from('students')
      .select(`
        *,
        profiles!inner(first_name, last_name, email, phone)
      `)
    if (error) throw error
    return data
  },

  async getAllTeachers() {
    const { data, error } = await supabase
      .from('teachers')
      .select(`
        *,
        profiles!inner(first_name, last_name, email, phone)
      `)
    if (error) throw error
    return data
  },

  async addStudent(userId, studentData) {
    const { error } = await supabase
      .from('students')
      .insert([
        {
          id: studentData.studentId,
          user_id: userId,
          admission_number: studentData.admissionNumber,
          semester: studentData.semester || 1,
        },
      ])
    if (error) throw error
  },

  async addTeacher(userId, teacherData) {
    const { error } = await supabase
      .from('teachers')
      .insert([
        {
          id: teacherData.teacherId,
          user_id: userId,
          employee_id: teacherData.employeeId,
          department: teacherData.department,
          qualification: teacherData.qualification,
        },
      ])
    if (error) throw error
  },

  async addSubject(code, name, credits, semester, description) {
    const { data, error } = await supabase
      .from('subjects')
      .insert([{ code, name, credits, semester, description }])
    if (error) throw error
    return data
  },

  async assignTeacherToSubject(teacherId, subjectId, semester) {
    const { error } = await supabase
      .from('teacher_subjects')
      .insert([{ teacher_id: teacherId, subject_id: subjectId, semester }])
    if (error) throw error
  },

  async enrollStudentInSubject(studentId, subjectId, semester) {
    const { error } = await supabase
      .from('student_subjects')
      .insert([{ student_id: studentId, subject_id: subjectId, semester }])
    if (error) throw error
  },

  async getAnalytics() {
    const { data: students } = await supabase
      .from('students')
      .select('id, cgpa, current_attendance_percentage')

    const { data: teachers } = await supabase
      .from('teachers')
      .select('id, department')

    const { data: marks } = await supabase
      .from('marks')
      .select('grade')

    return {
      totalStudents: students?.length || 0,
      totalTeachers: teachers?.length || 0,
      avgCGPA:
        students?.reduce((sum, s) => sum + (s.cgpa || 0), 0) / (students?.length || 1),
      avgAttendance:
        students?.reduce((sum, s) => sum + (s.current_attendance_percentage || 0), 0) /
        (students?.length || 1),
    }
  },
}

// ========== MESSAGING SERVICE ==========
export const messagingService = {
  async sendMessage(senderId, receiverId, senderRole, receiverRole, message) {
    const { error } = await supabase
      .from('messages')
      .insert([
        {
          sender_id: senderId,
          receiver_id: receiverId,
          sender_role: senderRole,
          receiver_role: receiverRole,
          message_text: message,
        },
      ])
    if (error) throw error
  },

  async getConversation(userId, otherId, userRole) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .or(
        `and(sender_id.eq.${userId},receiver_id.eq.${otherId}),and(sender_id.eq.${otherId},receiver_id.eq.${userId})`
      )
      .order('created_at', { ascending: true })
    if (error) throw error
    return data
  },

  async markMessageAsRead(messageId) {
    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('id', messageId)
    if (error) throw error
  },

  async getConversationList(userId, userRole) {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .order('created_at', { ascending: false })

    if (error) throw error

    const conversations = new Map()
    data.forEach(msg => {
      const otherId = msg.sender_id === userId ? msg.receiver_id : msg.sender_id
      if (!conversations.has(otherId)) {
        conversations.set(otherId, {
          userId: otherId,
          lastMessage: msg.message_text,
          lastMessageTime: msg.created_at,
          unreadCount: msg.receiver_id === userId && !msg.is_read ? 1 : 0,
        })
      } else if (msg.receiver_id === userId && !msg.is_read) {
        conversations.get(otherId).unreadCount++
      }
    })

    return Array.from(conversations.values())
  },

  subscribeToMessages(userId, callback) {
    return supabase
      .channel(`messages-${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages',
          filter: `receiver_id=eq.${userId}`,
        },
        (payload) => callback(payload)
      )
      .subscribe()
  },
}
