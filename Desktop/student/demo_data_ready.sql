-- ================================================================
-- DEMO DATA - READY TO USE
-- ================================================================
-- INSTRUCTION: Create these 15 auth users in Supabase with these exact UUIDs
-- Go to Supabase SQL Editor and run this first:
-- 
-- SELECT * FROM auth.users;  -- Check if empty
-- 
-- Then create users in Supabase Auth dashboard manually with these emails:
-- Email: raj.kumar@college.edu, Password: password123
-- Email: priya.sharma@college.edu, Password: password123
-- ... etc (all 15 users listed below)
--
-- Once created, run this entire script.

-- ================================================================
-- PROFILES (Linked to auth.users)
-- ================================================================

INSERT INTO profiles (id, role, first_name, last_name, email, phone, date_of_birth, gender, created_at)
VALUES
('cfd96d61-7461-438a-99c3-90278cc29e7a', 'student', 'Raj', 'Kumar', 'raj.kumar@college.edu', '9876543210', '2004-05-15', 'Male', CURRENT_TIMESTAMP),
('0dd5f7a9-08ba-4f1e-bae5-1ac467499c24', 'student', 'Priya', 'Sharma', 'priya.sharma@college.edu', '9876543211', '2004-08-22', 'Female', CURRENT_TIMESTAMP),
('25949cc0-b4cd-4d9e-93e7-970160939177', 'student', 'Arjun', 'Singh', 'arjun.singh@college.edu', '9876543212', '2004-03-10', 'Male', CURRENT_TIMESTAMP),
('91faac77-38a6-4241-af7c-839b4cdb9e84', 'student', 'Deepika', 'Patel', 'deepika.patel@college.edu', '9876543213', '2004-11-18', 'Female', CURRENT_TIMESTAMP),
('c0758382-cb5c-48ee-a69f-9e0f5aa5b461', 'student', 'Aditya', 'Gupta', 'aditya.gupta@college.edu', '9876543214', '2004-06-25', 'Male', CURRENT_TIMESTAMP),
('a668b192-5bd8-4aaa-a054-179b64335108', 'student', 'Neha', 'Verma', 'neha.verma@college.edu', '9876543215', '2004-09-12', 'Female', CURRENT_TIMESTAMP),
('0f6eb713-7463-44ce-b494-6426ff9b8427', 'student', 'Vikram', 'Das', 'vikram.das@college.edu', '9876543216', '2004-02-08', 'Male', CURRENT_TIMESTAMP),
('01b28006-ea20-43e5-8a62-1ccf3c712d00', 'student', 'Isha', 'Reddy', 'isha.reddy@college.edu', '9876543217', '2004-07-30', 'Female', CURRENT_TIMESTAMP),
('7bc209e0-e349-4476-b38f-b23daacb5a45', 'student', 'Rohan', 'Joshi', 'rohan.joshi@college.edu', '9876543218', '2004-12-05', 'Male', CURRENT_TIMESTAMP),
('b4c6a865-f290-4714-b7da-6bd68278fca1', 'student', 'Ananya', 'Nair', 'ananya.nair@college.edu', '9876543219', '2004-04-20', 'Female', CURRENT_TIMESTAMP),
('f3b0145e-1e05-4d06-9c55-3648e65f88c8', 'teacher', 'Dr.', 'Ramesh', 'ramesh.singh@college.edu', '9800000001', '1985-03-10', 'Male', CURRENT_TIMESTAMP),
('011d87d9-94b7-4c19-ab20-921c012cbdfe', 'teacher', 'Prof.', 'Anjali', 'anjali.sharma@college.edu', '9800000002', '1988-07-22', 'Female', CURRENT_TIMESTAMP),
('aa0504e1-2056-418a-97bd-70545f664c43', 'teacher', 'Dr.', 'Vikram', 'vikram.kumar@college.edu', '9800000003', '1982-11-15', 'Male', CURRENT_TIMESTAMP),
('10a8af09-6d12-4cb2-a4a3-c6913df4ae5a', 'admin', 'Suresh', 'Kumar', 'suresh.admin@college.edu', '9900000001', '1980-01-10', 'Male', CURRENT_TIMESTAMP),
('1141a4df-756d-4888-a5f2-cad8fb6ec0de', 'admin', 'Renu', 'Singh', 'renu.admin@college.edu', '9900000002', '1983-05-20', 'Female', CURRENT_TIMESTAMP);

-- ================================================================
-- STUDENTS
-- ================================================================

INSERT INTO students (id, user_id, admission_number, semester, cgpa, current_attendance_percentage)
VALUES
('111723043001', 'cfd96d61-7461-438a-99c3-90278cc29e7a', 'ADM001', 2, 3.45, 85),
('111723043002', '0dd5f7a9-08ba-4f1e-bae5-1ac467499c24', 'ADM002', 2, 3.78, 92),
('111723043003', '25949cc0-b4cd-4d9e-93e7-970160939177', 'ADM003', 2, 3.12, 78),
('111723043004', '91faac77-38a6-4241-af7c-839b4cdb9e84', 'ADM004', 2, 3.56, 88),
('111723043005', 'c0758382-cb5c-48ee-a69f-9e0f5aa5b461', 'ADM005', 2, 2.98, 72),
('111723043006', 'a668b192-5bd8-4aaa-a054-179b64335108', 'ADM006', 2, 3.67, 90),
('111723043007', '0f6eb713-7463-44ce-b494-6426ff9b8427', 'ADM007', 2, 3.23, 81),
('111723043008', '01b28006-ea20-43e5-8a62-1ccf3c712d00', 'ADM008', 2, 3.89, 95),
('111723043009', '7bc209e0-e349-4476-b38f-b23daacb5a45', 'ADM009', 2, 3.01, 75),
('111723043010', 'b4c6a865-f290-4714-b7da-6bd68278fca1', 'ADM010', 2, 3.54, 87);

-- ================================================================
-- TEACHERS
-- ================================================================

INSERT INTO teachers (id, user_id, employee_id, department, qualification, experience_years)
VALUES
('222823043001', 'f3b0145e-1e05-4d06-9c55-3648e65f88c8', 'EMP001', 'Computer Science', 'PhD in CS', 15),
('222823043002', '011d87d9-94b7-4c19-ab20-921c012cbdfe', 'EMP002', 'Computer Science', 'M.Tech', 10),
('222823043003', 'aa0504e1-2056-418a-97bd-70545f664c43', 'EMP003', 'Computer Science', 'PhD in CS', 12);

-- ================================================================
-- ADMINS
-- ================================================================

INSERT INTO admins (id, user_id, employee_id, department)
VALUES
('333823043001', '10a8af09-6d12-4cb2-a4a3-c6913df4ae5a', 'ADMIN001', 'Academic Affairs'),
('333823043002', '1141a4df-756d-4888-a5f2-cad8fb6ec0de', 'ADMIN002', 'Student Services');

-- ================================================================
-- SUBJECTS
-- ================================================================

INSERT INTO subjects (code, name, credits, semester, description)
VALUES
('CS201', 'Data Structures', 4, 2, 'Fundamental data structures and algorithms'),
('CS202', 'Web Development', 3, 2, 'HTML, CSS, JavaScript fundamentals'),
('CS203', 'Database Systems', 4, 2, 'SQL and relational database design'),
('CS204', 'Object Oriented Programming', 4, 2, 'OOP concepts and design patterns'),
('CS205', 'Software Engineering', 3, 2, 'SDLC and software development practices'),
('CS206', 'Computer Networks', 4, 2, 'Networking protocols and architecture');

-- ================================================================
-- TEACHER_SUBJECTS (Assign teachers to subjects)
-- ================================================================

INSERT INTO teacher_subjects (teacher_id, subject_id, semester)
VALUES
('222823043001', 1, 2),
('222823043001', 3, 2),
('222823043001', 4, 2),
('222823043002', 2, 2),
('222823043002', 5, 2),
('222823043003', 6, 2);

-- ================================================================
-- STUDENT_SUBJECTS (Enroll students in subjects)
-- ================================================================

INSERT INTO student_subjects (student_id, subject_id, semester)
VALUES
('111723043001', 1, 2), ('111723043001', 2, 2), ('111723043001', 3, 2), ('111723043001', 4, 2), ('111723043001', 5, 2), ('111723043001', 6, 2),
('111723043002', 1, 2), ('111723043002', 2, 2), ('111723043002', 3, 2), ('111723043002', 4, 2), ('111723043002', 5, 2), ('111723043002', 6, 2),
('111723043003', 1, 2), ('111723043003', 2, 2), ('111723043003', 3, 2), ('111723043003', 4, 2), ('111723043003', 5, 2), ('111723043003', 6, 2),
('111723043004', 1, 2), ('111723043004', 2, 2), ('111723043004', 3, 2), ('111723043004', 4, 2), ('111723043004', 5, 2), ('111723043004', 6, 2),
('111723043005', 1, 2), ('111723043005', 2, 2), ('111723043005', 3, 2), ('111723043005', 4, 2), ('111723043005', 5, 2), ('111723043005', 6, 2),
('111723043006', 1, 2), ('111723043006', 2, 2), ('111723043006', 3, 2), ('111723043006', 4, 2), ('111723043006', 5, 2), ('111723043006', 6, 2),
('111723043007', 1, 2), ('111723043007', 2, 2), ('111723043007', 3, 2), ('111723043007', 4, 2), ('111723043007', 5, 2), ('111723043007', 6, 2),
('111723043008', 1, 2), ('111723043008', 2, 2), ('111723043008', 3, 2), ('111723043008', 4, 2), ('111723043008', 5, 2), ('111723043008', 6, 2),
('111723043009', 1, 2), ('111723043009', 2, 2), ('111723043009', 3, 2), ('111723043009', 4, 2), ('111723043009', 5, 2), ('111723043009', 6, 2),
('111723043010', 1, 2), ('111723043010', 2, 2), ('111723043010', 3, 2), ('111723043010', 4, 2), ('111723043010', 5, 2), ('111723043010', 6, 2);

-- ================================================================
-- ATTENDANCE
-- ================================================================

INSERT INTO attendance (student_id, subject_id, teacher_id, attendance_date, status, remarks)
VALUES
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '30 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '29 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '28 days', 'absent', 'Sick'),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '27 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '26 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '25 days', 'late', 'Traffic'),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '24 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '23 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '22 days', 'present', NULL),
('111723043001', 1, '222823043001', CURRENT_DATE - INTERVAL '21 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '30 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '29 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '28 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '27 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '26 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '25 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '24 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '23 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '22 days', 'present', NULL),
('111723043002', 1, '222823043001', CURRENT_DATE - INTERVAL '21 days', 'present', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '30 days', 'absent', 'Not Well'),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '29 days', 'absent', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '28 days', 'present', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '27 days', 'absent', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '26 days', 'present', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '25 days', 'absent', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '24 days', 'present', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '23 days', 'absent', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '22 days', 'present', NULL),
('111723043003', 1, '222823043001', CURRENT_DATE - INTERVAL '21 days', 'absent', NULL),
('111723043004', 1, '222823043001', CURRENT_DATE - INTERVAL '15 days', 'present', NULL),
('111723043005', 1, '222823043001', CURRENT_DATE - INTERVAL '14 days', 'present', NULL),
('111723043006', 1, '222823043001', CURRENT_DATE - INTERVAL '13 days', 'present', NULL),
('111723043007', 1, '222823043001', CURRENT_DATE - INTERVAL '12 days', 'present', NULL),
('111723043008', 1, '222823043001', CURRENT_DATE - INTERVAL '11 days', 'present', NULL),
('111723043009', 1, '222823043001', CURRENT_DATE - INTERVAL '10 days', 'absent', NULL),
('111723043010', 1, '222823043001', CURRENT_DATE - INTERVAL '9 days', 'present', NULL);

-- ================================================================
-- MARKS
-- ================================================================

INSERT INTO marks (student_id, subject_id, teacher_id, assignment_marks, midterm_marks, final_marks, total_marks, grade, semester, remarks)
VALUES
('111723043001', 1, '222823043001', 18, 35, 72, 125, 'A', 2, 'Good performance'),
('111723043002', 1, '222823043001', 19, 38, 75, 132, 'A+', 2, 'Excellent'),
('111723043003', 1, '222823043001', 12, 25, 50, 87, 'C', 2, 'Needs improvement'),
('111723043004', 1, '222823043001', 17, 34, 70, 121, 'B+', 2, 'Good'),
('111723043005', 1, '222823043001', 14, 28, 55, 97, 'C+', 2, 'Average'),
('111723043006', 1, '222823043001', 19, 37, 76, 132, 'A+', 2, 'Excellent'),
('111723043007', 1, '222823043001', 15, 30, 62, 107, 'B', 2, 'Good'),
('111723043008', 1, '222823043001', 20, 39, 78, 137, 'A+', 2, 'Excellent'),
('111723043009', 1, '222823043001', 13, 26, 52, 91, 'C', 2, 'Needs improvement'),
('111723043010', 1, '222823043001', 18, 35, 71, 124, 'A', 2, 'Good'),
('111723043001', 3, '222823043001', 17, 33, 68, 118, 'B+', 2, 'Good'),
('111723043002', 3, '222823043001', 19, 37, 74, 130, 'A+', 2, 'Excellent'),
('111723043003', 3, '222823043001', 11, 24, 48, 83, 'C', 2, 'Needs improvement'),
('111723043004', 3, '222823043001', 16, 32, 68, 116, 'B', 2, 'Good'),
('111723043005', 3, '222823043001', 13, 27, 54, 94, 'C+', 2, 'Average'),
('111723043006', 3, '222823043001', 18, 36, 75, 129, 'A+', 2, 'Excellent'),
('111723043007', 3, '222823043001', 14, 29, 61, 104, 'B', 2, 'Good'),
('111723043008', 3, '222823043001', 20, 38, 77, 135, 'A+', 2, 'Excellent'),
('111723043009', 3, '222823043001', 12, 25, 50, 87, 'C', 2, 'Needs improvement'),
('111723043010', 3, '222823043001', 17, 34, 70, 121, 'A', 2, 'Good'),
('111723043001', 2, '222823043002', 19, 36, 73, 128, 'A', 2, 'Good performance'),
('111723043002', 2, '222823043002', 20, 39, 77, 136, 'A+', 2, 'Excellent'),
('111723043003', 2, '222823043002', 14, 27, 54, 95, 'C+', 2, 'Average'),
('111723043004', 2, '222823043002', 18, 35, 71, 124, 'A', 2, 'Good'),
('111723043005', 2, '222823043002', 15, 29, 57, 101, 'B', 2, 'Good'),
('111723043006', 2, '222823043002', 20, 38, 76, 134, 'A+', 2, 'Excellent'),
('111723043007', 2, '222823043002', 16, 31, 64, 111, 'B', 2, 'Good'),
('111723043008', 2, '222823043002', 21, 40, 79, 140, 'A+', 2, 'Excellent'),
('111723043009', 2, '222823043002', 13, 26, 51, 90, 'C', 2, 'Needs improvement'),
('111723043010', 2, '222823043002', 19, 36, 72, 127, 'A', 2, 'Good');

-- ================================================================
-- ASSIGNMENTS
-- ================================================================

INSERT INTO assignments (subject_id, teacher_id, title, description, due_date, max_marks)
VALUES
(1, '222823043001', 'Array Implementation', 'Implement array operations and sorting', CURRENT_DATE + INTERVAL '7 days', 20),
(1, '222823043001', 'Linked List Project', 'Create a linked list data structure', CURRENT_DATE + INTERVAL '14 days', 25),
(2, '222823043002', 'Personal Portfolio Website', 'Build a responsive portfolio using HTML, CSS, JS', CURRENT_DATE + INTERVAL '10 days', 30),
(3, '222823043001', 'Database Schema Design', 'Design a normalized database for an e-commerce system', CURRENT_DATE + INTERVAL '12 days', 25),
(4, '222823043001', 'OOP Design Patterns', 'Implement 3 design patterns in your language of choice', CURRENT_DATE + INTERVAL '15 days', 20),
(5, '222823043002', 'Software Requirements Document', 'Create SRS for a college management system', CURRENT_DATE + INTERVAL '8 days', 25);

-- ================================================================
-- TIMETABLES
-- ================================================================

INSERT INTO timetables (subject_id, teacher_id, day_of_week, start_time, end_time, room_number, semester)
VALUES
(1, '222823043001', 'Monday', '09:00:00', '10:30:00', 'A201', 2),
(1, '222823043001', 'Wednesday', '09:00:00', '10:30:00', 'A201', 2),
(1, '222823043001', 'Friday', '09:00:00', '10:30:00', 'A201', 2),
(2, '222823043002', 'Tuesday', '10:00:00', '11:30:00', 'A202', 2),
(2, '222823043002', 'Thursday', '10:00:00', '11:30:00', 'A202', 2),
(2, '222823043002', 'Saturday', '09:00:00', '10:30:00', 'A202', 2),
(3, '222823043001', 'Monday', '11:00:00', '12:30:00', 'A203', 2),
(3, '222823043001', 'Wednesday', '11:00:00', '12:30:00', 'A203', 2),
(3, '222823043001', 'Friday', '11:00:00', '12:30:00', 'A203', 2),
(4, '222823043001', 'Tuesday', '14:00:00', '15:30:00', 'A204', 2),
(4, '222823043001', 'Thursday', '14:00:00', '15:30:00', 'A204', 2),
(5, '222823043002', 'Monday', '14:00:00', '15:30:00', 'A205', 2),
(5, '222823043002', 'Wednesday', '14:00:00', '15:30:00', 'A205', 2),
(6, '222823043003', 'Tuesday', '11:00:00', '12:30:00', 'A206', 2),
(6, '222823043003', 'Thursday', '11:00:00', '12:30:00', 'A206', 2),
(6, '222823043003', 'Saturday', '10:00:00', '11:30:00', 'A206', 2);

-- ================================================================
-- NOTIFICATIONS
-- ================================================================

INSERT INTO notifications (student_id, teacher_id, type, title, message, is_read)
VALUES
('111723043003', '222823043001', 'attendance_alert', 'Low Attendance Warning', 'Your attendance in Data Structures is below 75%. Please attend classes regularly.', FALSE),
('111723043005', '222823043001', 'attendance_alert', 'Attendance Reminder', 'Your attendance is at 72%. Improve your attendance this week.', FALSE),
('111723043009', '222823043001', 'attendance_alert', 'Critical Attendance Alert', 'Your attendance has dropped to 71%. Please meet your advisor.', FALSE),
('111723043001', NULL, 'assignment_deadline', 'Assignment Due Soon', 'Array Implementation assignment is due in 3 days', FALSE),
('111723043002', NULL, 'assignment_deadline', 'Upcoming Deadline', 'Personal Portfolio Website is due in 2 days', FALSE),
('111723043001', NULL, 'marks_uploaded', 'Marks Published', 'Your marks for Data Structures have been published. Check your dashboard.', TRUE),
('111723043002', NULL, 'marks_uploaded', 'Results Available', 'Your semester results are now available.', TRUE),
('111723043003', NULL, 'alert', 'Performance Alert', 'Your performance in some subjects needs improvement. Consider meeting your teachers.', FALSE);

-- ================================================================
-- MESSAGES
-- ================================================================

INSERT INTO messages (sender_id, receiver_id, sender_role, receiver_role, message_text, is_read, created_at)
VALUES
('111723043001', '222823043001', 'student', 'teacher', 'Hi Dr. Ramesh, I had a doubt about the linked list implementation.', TRUE, CURRENT_TIMESTAMP - INTERVAL '2 days'),
('222823043001', '111723043001', 'teacher', 'student', 'Sure Raj! Come to my office hours on Friday at 4 PM. We can discuss it.', TRUE, CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '1 hour'),
('111723043001', '222823043001', 'student', 'teacher', 'Thank you! Will be there.', TRUE, CURRENT_TIMESTAMP - INTERVAL '2 days' + INTERVAL '2 hours'),
('111723043003', '222823043001', 'student', 'teacher', 'Dr. Ramesh, I am struggling with data structures. Can you help?', FALSE, CURRENT_TIMESTAMP - INTERVAL '1 day'),
('222823043001', '111723043003', 'teacher', 'student', 'Arjun, I see you have low attendance. You need to focus. Let''s schedule extra sessions.', FALSE, CURRENT_TIMESTAMP - INTERVAL '1 day' + INTERVAL '2 hours'),
('111723043002', '222823043002', 'student', 'teacher', 'Prof. Anjali, my portfolio website code has a responsive design issue.', TRUE, CURRENT_TIMESTAMP - INTERVAL '3 days'),
('222823043002', '111723043002', 'teacher', 'student', 'Can you share your code? I''ll review it.', TRUE, CURRENT_TIMESTAMP - INTERVAL '3 days' + INTERVAL '30 minutes'),
('111723043005', '222823043002', 'student', 'teacher', 'Hi Professor, when is the Web Development assignment due?', FALSE, CURRENT_TIMESTAMP - INTERVAL '1 hour'),
('222823043002', '111723043005', 'teacher', 'student', 'Due date is next Sunday. Make sure to submit on time.', FALSE, CURRENT_TIMESTAMP),
('111723043009', '222823043001', 'student', 'teacher', 'Sir, can I meet you to discuss my performance?', FALSE, CURRENT_TIMESTAMP - INTERVAL '12 hours');

-- ================================================================
-- SKILLS
-- ================================================================

INSERT INTO skills (student_id, skill_name, proficiency_level, verified_by_teacher, verified_date)
VALUES
('111723043001', 'Java Programming', 'Intermediate', '222823043001', CURRENT_DATE - INTERVAL '30 days'),
('111723043001', 'Python', 'Advanced', '222823043001', CURRENT_DATE - INTERVAL '20 days'),
('111723043002', 'JavaScript', 'Advanced', '222823043002', CURRENT_DATE - INTERVAL '25 days'),
('111723043002', 'React.js', 'Intermediate', '222823043002', CURRENT_DATE - INTERVAL '15 days'),
('111723043004', 'SQL', 'Intermediate', '222823043001', CURRENT_DATE - INTERVAL '35 days'),
('111723043006', 'Full Stack Development', 'Advanced', '222823043002', CURRENT_DATE - INTERVAL '10 days'),
('111723043008', 'Web Development', 'Advanced', '222823043002', CURRENT_DATE - INTERVAL '5 days'),
('111723043008', 'Database Design', 'Advanced', '222823043001', CURRENT_DATE - INTERVAL '8 days');

-- ================================================================
-- SPORTS ACTIVITIES
-- ================================================================

INSERT INTO sports_activities (student_id, activity_name, sport_type, level, achievement_date)
VALUES
('111723043002', 'Cricket Runner-up', 'Cricket', 'College', CURRENT_DATE - INTERVAL '60 days'),
('111723043004', 'Basketball Goalkeeper', 'Basketball', 'School', CURRENT_DATE - INTERVAL '45 days'),
('111723043006', 'Chess Champion', 'Chess', 'District', CURRENT_DATE - INTERVAL '30 days'),
('111723043007', 'Football Forward', 'Football', 'College', CURRENT_DATE - INTERVAL '20 days'),
('111723043008', 'Badminton Doubles Winner', 'Badminton', 'State', CURRENT_DATE - INTERVAL '15 days'),
('111723043009', 'Volleyball Captain', 'Volleyball', 'College', CURRENT_DATE - INTERVAL '40 days');
