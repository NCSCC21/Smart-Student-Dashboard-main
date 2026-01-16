-- ================================================================
-- SMART STUDENT DASHBOARD - COMPLETE DATABASE SCHEMA
-- ================================================================

-- 1. PROFILES TABLE (linked to auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  role VARCHAR(50) NOT NULL CHECK (role IN ('student', 'teacher', 'admin')),
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  date_of_birth DATE,
  gender VARCHAR(20),
  profile_photo_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. STUDENTS TABLE
CREATE TABLE students (
  id VARCHAR(12) PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  admission_number VARCHAR(20) NOT NULL UNIQUE,
  semester INT CHECK (semester BETWEEN 1 AND 8),
  cgpa DECIMAL(3, 2) DEFAULT 0,
  current_attendance_percentage DECIMAL(5, 2) DEFAULT 100,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TEACHERS TABLE
CREATE TABLE teachers (
  id VARCHAR(12) PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  employee_id VARCHAR(20) NOT NULL UNIQUE,
  department VARCHAR(100),
  qualification VARCHAR(200),
  experience_years INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. ADMINS TABLE
CREATE TABLE admins (
  id VARCHAR(12) PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  employee_id VARCHAR(20) NOT NULL UNIQUE,
  department VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. SUBJECTS TABLE
CREATE TABLE subjects (
  id SERIAL PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  credits INT,
  semester INT,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TEACHER_SUBJECTS TABLE (many-to-many)
CREATE TABLE teacher_subjects (
  id SERIAL PRIMARY KEY,
  teacher_id VARCHAR(12) NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  semester INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(teacher_id, subject_id, semester)
);

-- 7. STUDENT_SUBJECTS TABLE (many-to-many)
CREATE TABLE student_subjects (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  semester INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, subject_id, semester)
);

-- 8. ATTENDANCE TABLE
CREATE TABLE attendance (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id VARCHAR(12) NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  attendance_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent', 'late')),
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, subject_id, attendance_date)
);

-- 9. MARKS TABLE
CREATE TABLE marks (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id VARCHAR(12) NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  assignment_marks DECIMAL(5, 2),
  midterm_marks DECIMAL(5, 2),
  final_marks DECIMAL(5, 2),
  total_marks DECIMAL(5, 2),
  grade VARCHAR(2),
  semester INT,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(student_id, subject_id, semester)
);

-- 10. ASSIGNMENTS TABLE
CREATE TABLE assignments (
  id SERIAL PRIMARY KEY,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id VARCHAR(12) NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  due_date DATE NOT NULL,
  max_marks INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. TIMETABLES TABLE
CREATE TABLE timetables (
  id SERIAL PRIMARY KEY,
  subject_id INT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  teacher_id VARCHAR(12) NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  day_of_week VARCHAR(20) NOT NULL CHECK (day_of_week IN ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  room_number VARCHAR(50),
  semester INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. NOTIFICATIONS TABLE
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) REFERENCES students(id) ON DELETE CASCADE,
  teacher_id VARCHAR(12) REFERENCES teachers(id),
  type VARCHAR(50) NOT NULL CHECK (type IN ('attendance_alert', 'assignment_deadline', 'marks_uploaded', 'alert', 'general')),
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. MESSAGES TABLE (Teacher ↔ Student Chat)
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  sender_id VARCHAR(12) NOT NULL,
  receiver_id VARCHAR(12) NOT NULL,
  sender_role VARCHAR(50) NOT NULL,
  receiver_role VARCHAR(50) NOT NULL,
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 14. SKILLS TABLE
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  skill_name VARCHAR(100) NOT NULL,
  proficiency_level VARCHAR(50) CHECK (proficiency_level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
  verified_by_teacher VARCHAR(12) REFERENCES teachers(id),
  verified_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 15. SPORTS_ACTIVITIES TABLE
CREATE TABLE sports_activities (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(12) NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  activity_name VARCHAR(100) NOT NULL,
  sport_type VARCHAR(100),
  level VARCHAR(50) CHECK (level IN ('School', 'District', 'State', 'National', 'International')),
  achievement_date DATE,
  certificate_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ================================================================
-- INDEXES FOR PERFORMANCE
-- ================================================================
CREATE INDEX idx_students_user_id ON students(user_id);
CREATE INDEX idx_teachers_user_id ON teachers(user_id);
CREATE INDEX idx_admins_user_id ON admins(user_id);
CREATE INDEX idx_attendance_student_id ON attendance(student_id);
CREATE INDEX idx_attendance_subject_id ON attendance(subject_id);
CREATE INDEX idx_attendance_date ON attendance(attendance_date);
CREATE INDEX idx_marks_student_id ON marks(student_id);
CREATE INDEX idx_marks_subject_id ON marks(subject_id);
CREATE INDEX idx_marks_semester ON marks(semester);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_created ON messages(created_at);
CREATE INDEX idx_notifications_student_id ON notifications(student_id);
CREATE INDEX idx_notifications_created ON notifications(created_at);
CREATE INDEX idx_teacher_subjects_teacher ON teacher_subjects(teacher_id);
CREATE INDEX idx_student_subjects_student ON student_subjects(student_id);

-- ================================================================
-- ROW LEVEL SECURITY POLICIES
-- ================================================================

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE marks ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE timetables ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE sports_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE teacher_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_subjects ENABLE ROW LEVEL SECURITY;

-- PROFILES: Everyone can read their own, Admins can read all
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
  USING (auth.uid() = id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "profiles_insert_admin" ON profiles FOR INSERT
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- STUDENTS: Students see their own, Teachers see assigned students, Admins see all
CREATE POLICY "students_select_own" ON students FOR SELECT
  USING (
    auth.uid() = user_id 
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    OR EXISTS (
      SELECT 1 FROM teachers t 
      WHERE t.user_id = auth.uid() 
      AND EXISTS (
        SELECT 1 FROM student_subjects ss
        JOIN teacher_subjects ts ON ss.subject_id = ts.subject_id
        WHERE ss.student_id = students.id 
        AND ts.teacher_id = t.id
      )
    )
  );

CREATE POLICY "students_update_admin" ON students FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- TEACHERS: Teachers see their own, Admins see all
CREATE POLICY "teachers_select_own" ON teachers FOR SELECT
  USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

CREATE POLICY "teachers_update_admin" ON teachers FOR UPDATE
  USING ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- ADMINS: Admins see their own
CREATE POLICY "admins_select_own" ON admins FOR SELECT
  USING (auth.uid() = user_id OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- ATTENDANCE: Students see own, Teachers see assigned students' attendance, Admins see all
CREATE POLICY "attendance_select_student_own" ON attendance FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM students WHERE id = attendance.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    OR teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
  );

CREATE POLICY "attendance_insert_teacher" ON attendance FOR INSERT
  WITH CHECK (
    teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "attendance_update_teacher" ON attendance FOR UPDATE
  USING (
    teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- MARKS: Students see own, Teachers see assigned students' marks, Admins see all
CREATE POLICY "marks_select_student_own" ON marks FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM students WHERE id = marks.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    OR teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
  );

CREATE POLICY "marks_insert_teacher" ON marks FOR INSERT
  WITH CHECK (
    teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "marks_update_teacher" ON marks FOR UPDATE
  USING (
    teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- NOTIFICATIONS: Users see their own notifications
CREATE POLICY "notifications_select_own" ON notifications FOR SELECT
  USING (
    student_id = (SELECT id FROM students WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "notifications_insert_teacher" ON notifications FOR INSERT
  WITH CHECK (
    (SELECT role FROM profiles WHERE id = auth.uid()) IN ('teacher', 'admin')
  );

CREATE POLICY "notifications_update_own" ON notifications FOR UPDATE
  USING (
    student_id = (SELECT id FROM students WHERE user_id = auth.uid())
  );

-- MESSAGES: Users can see their own messages
CREATE POLICY "messages_select_own" ON messages FOR SELECT
  USING (
    sender_id = (SELECT id FROM students WHERE user_id = auth.uid())
    OR sender_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR receiver_id = (SELECT id FROM students WHERE user_id = auth.uid())
    OR receiver_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "messages_insert_user" ON messages FOR INSERT
  WITH CHECK (
    sender_id = (SELECT id FROM students WHERE user_id = auth.uid())
    OR sender_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
  );

-- SUBJECTS: Everyone can read
CREATE POLICY "subjects_select_all" ON subjects FOR SELECT
  USING (true);

-- TEACHER_SUBJECTS: Everyone can read, Admin can write
CREATE POLICY "teacher_subjects_select_all" ON teacher_subjects FOR SELECT
  USING (true);

CREATE POLICY "teacher_subjects_insert_admin" ON teacher_subjects FOR INSERT
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- STUDENT_SUBJECTS: Everyone can read, Admin can write
CREATE POLICY "student_subjects_select_all" ON student_subjects FOR SELECT
  USING (true);

CREATE POLICY "student_subjects_insert_admin" ON student_subjects FOR INSERT
  WITH CHECK ((SELECT role FROM profiles WHERE id = auth.uid()) = 'admin');

-- ASSIGNMENTS: Everyone can read, Teachers/Admins can write
CREATE POLICY "assignments_select_all" ON assignments FOR SELECT
  USING (true);

CREATE POLICY "assignments_insert_teacher" ON assignments FOR INSERT
  WITH CHECK (
    teacher_id = (SELECT id FROM teachers WHERE user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- TIMETABLES: Everyone can read
CREATE POLICY "timetables_select_all" ON timetables FOR SELECT
  USING (true);

-- SKILLS: Students see own, Teachers see assigned students' skills, Admins see all
CREATE POLICY "skills_select_own" ON skills FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM students WHERE id = skills.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "skills_insert_student" ON skills FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM students WHERE id = skills.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

-- SPORTS_ACTIVITIES: Students see own, Admins see all
CREATE POLICY "sports_select_own" ON sports_activities FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM students WHERE id = sports_activities.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );

CREATE POLICY "sports_insert_student" ON sports_activities FOR INSERT
  WITH CHECK (
    EXISTS (SELECT 1 FROM students WHERE id = sports_activities.student_id AND user_id = auth.uid())
    OR (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
  );
