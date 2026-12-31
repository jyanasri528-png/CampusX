// Sample demonstration data for Vishnu Engineering College Management System
// All names, records, and announcements are fictional sample entries for demo purposes.

export const DEPARTMENTS = [
  { code: 'CSE', name: 'Computer Science & Engineering', hod: 'Dr. Ramesh Kulkarni', intake: 180, labs: 8, color: '#6d28d9' },
  { code: 'ECE', name: 'Electronics & Communication', hod: 'Dr. Madhavi Rao', intake: 120, labs: 6, color: '#2563eb' },
  { code: 'IT', name: 'Information Technology', hod: 'Prof. Kiran Desai', intake: 120, labs: 5, color: '#4f46e5' },
  { code: 'AI&DS', name: 'AI & Data Science', hod: 'Dr. Priya Menon', intake: 60, labs: 4, color: '#7c3aed' },
  { code: 'EEE', name: 'Electrical & Electronics', hod: 'Dr. Suresh Nair', intake: 60, labs: 5, color: '#0284c7' },
  { code: 'MECH', name: 'Mechanical Engineering', hod: 'Prof. Arvind Joshi', intake: 90, labs: 7, color: '#059669' },
  { code: 'CIVIL', name: 'Civil Engineering', hod: 'Dr. Lakshmi Devi', intake: 60, labs: 4, color: '#d97706' },
];

export const SUBJECTS = [
  { code: 'CS501', name: 'Database Management Systems', dept: 'CSE', sem: 'Sem 5', credits: 4, facultyId: 'FAC-101' },
  { code: 'CS502', name: 'Operating Systems', dept: 'CSE', sem: 'Sem 5', credits: 4, facultyId: 'FAC-102' },
  { code: 'CS503', name: 'Computer Networks', dept: 'CSE', sem: 'Sem 5', credits: 3, facultyId: 'FAC-101' },
  { code: 'CS504', name: 'Web Technologies Lab', dept: 'CSE', sem: 'Sem 5', credits: 2, facultyId: 'FAC-103' },
  { code: 'AI501', name: 'Machine Learning Fundamentals', dept: 'AI&DS', sem: 'Sem 5', credits: 4, facultyId: 'FAC-104' },
  { code: 'EC501', name: 'Digital Signal Processing', dept: 'ECE', sem: 'Sem 5', credits: 4, facultyId: 'FAC-105' },
  { code: 'IT502', name: 'Cloud Computing Essentials', dept: 'IT', sem: 'Sem 5', credits: 3, facultyId: 'FAC-103' },
  { code: 'ME501', name: 'Thermodynamics & Heat Transfer', dept: 'MECH', sem: 'Sem 5', credits: 4, facultyId: 'FAC-106' },
];

export const INITIAL_STUDENTS = [
  { id: 'STU-2301', rollNo: 'VEC23CSE042', name: 'Ananya Sharma', dept: 'CSE', year: '3rd Year', semester: 'Sem 5', email: 'ananya.s@vishnu-demo.edu', phone: '9876543210', attendancePct: 92, cgpa: 8.9, feeStatus: 'Paid', status: 'Active' },
  { id: 'STU-2302', rollNo: 'VEC23CSE018', name: 'Karthik Reddy', dept: 'CSE', year: '3rd Year', semester: 'Sem 5', email: 'karthik.r@vishnu-demo.edu', phone: '9876543211', attendancePct: 86, cgpa: 8.4, feeStatus: 'Pending', status: 'Active' },
  { id: 'STU-2303', rollNo: 'VEC23CSE055', name: 'Sneha Patel', dept: 'CSE', year: '3rd Year', semester: 'Sem 5', email: 'sneha.p@vishnu-demo.edu', phone: '9876543212', attendancePct: 95, cgpa: 9.2, feeStatus: 'Paid', status: 'Active' },
  { id: 'STU-2304', rollNo: 'VEC23IT011', name: 'Priya Nair', dept: 'IT', year: '3rd Year', semester: 'Sem 5', email: 'priya.n@vishnu-demo.edu', phone: '9876543213', attendancePct: 89, cgpa: 8.7, feeStatus: 'Paid', status: 'Active' },
  { id: 'STU-2305', rollNo: 'VEC23ECE022', name: 'Vikram Aditya', dept: 'ECE', year: '3rd Year', semester: 'Sem 5', email: 'vikram.a@vishnu-demo.edu', phone: '9876543214', attendancePct: 73, cgpa: 7.6, feeStatus: 'Overdue', status: 'Active' },
  { id: 'STU-2306', rollNo: 'VEC24AI009', name: 'Meghana Iyer', dept: 'AI&DS', year: '2nd Year', semester: 'Sem 3', email: 'meghana.i@vishnu-demo.edu', phone: '9876543215', attendancePct: 94, cgpa: 9.1, feeStatus: 'Paid', status: 'Active' },
  { id: 'STU-2307', rollNo: 'VEC22ME027', name: 'Rohan Verma', dept: 'MECH', year: '4th Year', semester: 'Sem 7', email: 'rohan.v@vishnu-demo.edu', phone: '9876543216', attendancePct: 81, cgpa: 7.9, feeStatus: 'Partial', status: 'Active' },
  { id: 'STU-2308', rollNo: 'VEC24CSE064', name: 'Harshitha Rao', dept: 'CSE', year: '2nd Year', semester: 'Sem 3', email: 'harshitha.r@vishnu-demo.edu', phone: '9876543217', attendancePct: 90, cgpa: 8.6, feeStatus: 'Paid', status: 'Active' },
  { id: 'STU-2309', rollNo: 'VEC23EEE014', name: 'Aditya Kulkarni', dept: 'EEE', year: '3rd Year', semester: 'Sem 5', email: 'aditya.k@vishnu-demo.edu', phone: '9876543218', attendancePct: 78, cgpa: 7.8, feeStatus: 'Pending', status: 'Active' },
  { id: 'STU-2310', rollNo: 'VEC22CV005', name: 'Divya Krishnan', dept: 'CIVIL', year: '4th Year', semester: 'Sem 7', email: 'divya.k@vishnu-demo.edu', phone: '9876543219', attendancePct: 88, cgpa: 8.3, feeStatus: 'Paid', status: 'Active' },
];

export const INITIAL_FACULTY = [
  { id: 'FAC-101', name: 'Dr. Ramesh Kulkarni', dept: 'CSE', designation: 'Professor & HOD', qualification: 'Ph.D. (CS)', experience: '16 Years', email: 'ramesh.k@vishnu-demo.edu', phone: '9848011101', subjects: ['CS501 - DBMS', 'CS503 - Computer Networks'], status: 'Active' },
  { id: 'FAC-102', name: 'Prof. Deepika Sen', dept: 'CSE', designation: 'Associate Professor', qualification: 'M.Tech (CSE)', experience: '10 Years', email: 'deepika.s@vishnu-demo.edu', phone: '9848011102', subjects: ['CS502 - Operating Systems'], status: 'Active' },
  { id: 'FAC-103', name: 'Prof. Kiran Desai', dept: 'IT', designation: 'Assistant Professor', qualification: 'M.Tech (IT)', experience: '8 Years', email: 'kiran.d@vishnu-demo.edu', phone: '9848011103', subjects: ['CS504 - Web Tech Lab', 'IT502 - Cloud Computing'], status: 'Active' },
  { id: 'FAC-104', name: 'Dr. Priya Menon', dept: 'AI&DS', designation: 'Professor & HOD', qualification: 'Ph.D. (AI/ML)', experience: '14 Years', email: 'priya.m@vishnu-demo.edu', phone: '9848011104', subjects: ['AI501 - Machine Learning'], status: 'Active' },
  { id: 'FAC-105', name: 'Dr. Madhavi Rao', dept: 'ECE', designation: 'Professor & HOD', qualification: 'Ph.D. (ECE)', experience: '15 Years', email: 'madhavi.r@vishnu-demo.edu', phone: '9848011105', subjects: ['EC501 - DSP'], status: 'Active' },
  { id: 'FAC-106', name: 'Prof. Arvind Joshi', dept: 'MECH', designation: 'Associate Professor', qualification: 'M.Tech (Thermal)', experience: '12 Years', email: 'arvind.j@vishnu-demo.edu', phone: '9848011106', subjects: ['ME501 - Thermodynamics'], status: 'Active' },
];

export const INITIAL_RESULTS = [
  { id: 'RES-1', studentId: 'STU-2301', studentName: 'Ananya Sharma', rollNo: 'VEC23CSE042', dept: 'CSE', semester: 'Sem 5', subject: 'Database Management Systems', internal: 28, external: 64, total: 92, grade: 'O', status: 'Pass' },
  { id: 'RES-2', studentId: 'STU-2301', studentName: 'Ananya Sharma', rollNo: 'VEC23CSE042', dept: 'CSE', semester: 'Sem 5', subject: 'Operating Systems', internal: 26, external: 59, total: 85, grade: 'A+', status: 'Pass' },
  { id: 'RES-3', studentId: 'STU-2301', studentName: 'Ananya Sharma', rollNo: 'VEC23CSE042', dept: 'CSE', semester: 'Sem 5', subject: 'Computer Networks', internal: 27, external: 58, total: 85, grade: 'A+', status: 'Pass' },
  { id: 'RES-4', studentId: 'STU-2301', studentName: 'Ananya Sharma', rollNo: 'VEC23CSE042', dept: 'CSE', semester: 'Sem 5', subject: 'Web Technologies Lab', internal: 29, external: 66, total: 95, grade: 'O', status: 'Pass' },
  { id: 'RES-5', studentId: 'STU-2302', studentName: 'Karthik Reddy', rollNo: 'VEC23CSE018', dept: 'CSE', semester: 'Sem 5', subject: 'Database Management Systems', internal: 24, external: 54, total: 78, grade: 'A', status: 'Pass' },
  { id: 'RES-6', studentId: 'STU-2303', studentName: 'Sneha Patel', rollNo: 'VEC23CSE055', dept: 'CSE', semester: 'Sem 5', subject: 'Database Management Systems', internal: 29, external: 65, total: 94, grade: 'O', status: 'Pass' },
  { id: 'RES-7', studentId: 'STU-2304', studentName: 'Priya Nair', rollNo: 'VEC23IT011', dept: 'IT', semester: 'Sem 5', subject: 'Cloud Computing Essentials', internal: 26, external: 61, total: 87, grade: 'A+', status: 'Pass' },
  { id: 'RES-8', studentId: 'STU-2305', studentName: 'Vikram Aditya', rollNo: 'VEC23ECE022', dept: 'ECE', semester: 'Sem 5', subject: 'Digital Signal Processing', internal: 17, external: 34, total: 51, grade: 'C', status: 'Pass' },
  { id: 'RES-9', studentId: 'STU-2306', studentName: 'Meghana Iyer', rollNo: 'VEC24AI009', dept: 'AI&DS', semester: 'Sem 3', subject: 'Machine Learning Fundamentals', internal: 28, external: 63, total: 91, grade: 'O', status: 'Pass' },
  { id: 'RES-10', studentId: 'STU-2307', studentName: 'Rohan Verma', rollNo: 'VEC22ME027', dept: 'MECH', semester: 'Sem 7', subject: 'Thermodynamics & Heat Transfer', internal: 21, external: 46, total: 67, grade: 'B+', status: 'Pass' },
];

export const INITIAL_FEES = [
  { id: 'FEE-5001', studentId: 'STU-2301', studentName: 'Ananya Sharma', rollNo: 'VEC23CSE042', dept: 'CSE', category: 'Tuition & Lab Fee (Sem 5)', amount: 48500, paidAmount: 48500, dueDate: '2026-12-15', paidDate: '2026-12-08', status: 'Paid', receiptNo: 'VEC-RCP-2026-041' },
  { id: 'FEE-5002', studentId: 'STU-2302', studentName: 'Karthik Reddy', rollNo: 'VEC23CSE018', dept: 'CSE', category: 'Tuition & Lab Fee (Sem 5)', amount: 48500, paidAmount: 0, dueDate: '2027-01-15', paidDate: null, status: 'Pending', receiptNo: null },
  { id: 'FEE-5003', studentId: 'STU-2303', studentName: 'Sneha Patel', rollNo: 'VEC23CSE055', dept: 'CSE', category: 'Tuition & Lab Fee (Sem 5)', amount: 48500, paidAmount: 48500, dueDate: '2026-12-15', paidDate: '2026-12-02', status: 'Paid', receiptNo: 'VEC-RCP-2026-029' },
  { id: 'FEE-5004', studentId: 'STU-2304', studentName: 'Priya Nair', rollNo: 'VEC23IT011', dept: 'IT', category: 'Tuition & Library Fee (Sem 5)', amount: 46000, paidAmount: 46000, dueDate: '2026-12-15', paidDate: '2026-12-10', status: 'Paid', receiptNo: 'VEC-RCP-2026-052' },
  { id: 'FEE-5005', studentId: 'STU-2305', studentName: 'Vikram Aditya', rollNo: 'VEC23ECE022', dept: 'ECE', category: 'Tuition & Hostel Fee (Sem 5)', amount: 72000, paidAmount: 0, dueDate: '2026-11-30', paidDate: null, status: 'Overdue', receiptNo: null },
  { id: 'FEE-5006', studentId: 'STU-2306', studentName: 'Meghana Iyer', rollNo: 'VEC24AI009', dept: 'AI&DS', category: 'Tuition & AI Lab Fee (Sem 3)', amount: 52000, paidAmount: 52000, dueDate: '2026-12-20', paidDate: '2026-12-12', status: 'Paid', receiptNo: 'VEC-RCP-2026-067' },
  { id: 'FEE-5007', studentId: 'STU-2307', studentName: 'Rohan Verma', rollNo: 'VEC22ME027', dept: 'MECH', category: 'Tuition & Exam Fee (Sem 7)', amount: 45000, paidAmount: 25000, dueDate: '2027-01-10', paidDate: '2026-12-14', status: 'Partial', receiptNo: 'VEC-RCP-2026-071' },
  { id: 'FEE-5008', studentId: 'STU-2309', studentName: 'Aditya Kulkarni', rollNo: 'VEC23EEE014', dept: 'EEE', category: 'Tuition & Lab Fee (Sem 5)', amount: 46500, paidAmount: 0, dueDate: '2027-01-20', paidDate: null, status: 'Pending', receiptNo: null },
];

export const INITIAL_ASSIGNMENTS = [
  { id: 'ASG-101', title: 'ER Diagram & Normalization Case Study', subject: 'Database Management Systems', dept: 'CSE', facultyName: 'Dr. Ramesh Kulkarni', dueDate: '2027-01-08', maxMarks: 20, status: 'Pending', submittedCount: 42, totalCount: 60, description: 'Design a normalized 3NF schema for a university library system with SQL DDL scripts.', studentScore: null },
  { id: 'ASG-102', title: 'CPU Scheduling Algorithms Simulation', subject: 'Operating Systems', dept: 'CSE', facultyName: 'Prof. Deepika Sen', dueDate: '2027-01-12', maxMarks: 25, status: 'Submitted', submittedCount: 51, totalCount: 60, description: 'Implement FCFS, SJF, and Round Robin schedulers and compare average waiting time.', studentScore: 23 },
  { id: 'ASG-103', title: 'TCP/IP Packet Analysis Report', subject: 'Computer Networks', dept: 'CSE', facultyName: 'Dr. Ramesh Kulkarni', dueDate: '2027-01-18', maxMarks: 15, status: 'Pending', submittedCount: 28, totalCount: 60, description: 'Capture HTTP and DNS handshakes in Wireshark and document each protocol header.', studentScore: null },
  { id: 'ASG-104', title: 'Responsive College Portal UI Sprint', subject: 'Web Technologies Lab', dept: 'CSE', facultyName: 'Prof. Kiran Desai', dueDate: '2027-01-05', maxMarks: 30, status: 'Graded', submittedCount: 58, totalCount: 60, description: 'Build a responsive React dashboard with sidebar navigation and light/dark theme toggle.', studentScore: 28 },
  { id: 'ASG-105', title: 'Linear Regression on Campus Energy Data', subject: 'Machine Learning Fundamentals', dept: 'AI&DS', facultyName: 'Dr. Priya Menon', dueDate: '2027-01-14', maxMarks: 20, status: 'Pending', submittedCount: 34, totalCount: 48, description: 'Train and evaluate a regression pipeline reporting RMSE and R² scores.', studentScore: null },
];

export const INITIAL_ANNOUNCEMENTS = [
  { id: 'ANN-1', title: 'Semester V Internal Assessment II Schedule Released', category: 'Exam', priority: 'High', date: '2026-12-28', author: 'Controller of Examinations', body: 'Sample notice: Internal Assessment II examinations for all B.Tech III Year departments will commence next week. Students are advised to check their timetables and carry college ID cards.' },
  { id: 'ANN-2', title: 'Annual Tech & Innovation Showcase Registrations Open', category: 'Event', priority: 'Normal', date: '2026-12-26', author: 'Office of Student Activities', body: 'Sample notice: Student teams from CSE, IT, ECE, AI&DS, EEE, MECH, and CIVIL are invited to register prototype demos for the upcoming campus technical showcase.' },
  { id: 'ANN-3', title: 'Even Semester Fee Payment Window Reminder', category: 'Academic', priority: 'High', date: '2026-12-24', author: 'Accounts & Finance Office', body: 'Sample notice: Students with pending tuition or lab fee balances may complete online payment through the Fee Management portal to receive instant digital receipts.' },
  { id: 'ANN-4', title: 'Campus Placement Readiness & Mock Interview Drive', category: 'Placement', priority: 'Normal', date: '2026-12-21', author: 'Training & Placement Cell', body: 'Sample notice: Final-year and pre-final-year students can enroll for aptitude refreshers, resume clinics, and technical mock interviews.' },
  { id: 'ANN-5', title: 'New AI & Cloud Computing Lab Inauguration', category: 'General', priority: 'Normal', date: '2026-12-18', author: 'Principal Office', body: 'Sample notice: The upgraded Computing Center Lab 3 now hosts GPU-assisted workstations for final-year project research and hands-on workshops.' },
];

export const INITIAL_TIMETABLE = {
  CSE: [
    { day: 'Monday', slots: ['DBMS (A-201)', 'OS (A-201)', 'Break', 'Networks (A-204)', 'Web Tech Lab (Lab 2)', 'Web Tech Lab (Lab 2)'] },
    { day: 'Tuesday', slots: ['OS (A-201)', 'Networks (A-201)', 'Break', 'DBMS (A-201)', 'Aptitude & Soft Skills', 'Library / Seminar'] },
    { day: 'Wednesday', slots: ['Networks (A-204)', 'DBMS (A-201)', 'Break', 'DBMS Lab (Lab 1)', 'DBMS Lab (Lab 1)', 'Sports / Clubs'] },
    { day: 'Thursday', slots: ['Web Tech (A-202)', 'OS (A-201)', 'Break', 'DBMS (A-201)', 'Mentoring Hour', 'Mini Project Review'] },
    { day: 'Friday', slots: ['OS Lab (Lab 3)', 'OS Lab (Lab 3)', 'Break', 'Networks (A-204)', 'Web Tech (A-202)', 'Placement Prep'] },
    { day: 'Saturday', slots: ['Technical Seminar', 'Coding Practice', 'Break', 'Department Activity', '—', '—'] },
  ],
  ECE: [
    { day: 'Monday', slots: ['DSP (B-102)', 'VLSI (B-102)', 'Break', 'Analog Circuits', 'DSP Lab (Lab 4)', 'DSP Lab (Lab 4)'] },
    { day: 'Tuesday', slots: ['VLSI (B-102)', 'Control Systems', 'Break', 'DSP (B-102)', 'Microcontrollers', 'Library'] },
    { day: 'Wednesday', slots: ['Control Systems', 'DSP (B-102)', 'Break', 'VLSI Lab', 'VLSI Lab', 'Sports'] },
    { day: 'Thursday', slots: ['Microcontrollers', 'Analog Circuits', 'Break', 'DSP (B-102)', 'Mentoring', 'Seminar'] },
    { day: 'Friday', slots: ['Embedded Lab', 'Embedded Lab', 'Break', 'VLSI (B-102)', 'Soft Skills', 'Club Activity'] },
    { day: 'Saturday', slots: ['Hardware Workshop', 'Open Lab', 'Break', '—', '—', '—'] },
  ],
  IT: [
    { day: 'Monday', slots: ['Cloud Comp (C-301)', 'DBMS (C-301)', 'Break', 'Web Tech (C-301)', 'Cloud Lab (Lab 2)', 'Cloud Lab (Lab 2)'] },
    { day: 'Tuesday', slots: ['DBMS (C-301)', 'SE & Agile', 'Break', 'Cloud Comp (C-301)', 'Aptitude', 'Seminar'] },
    { day: 'Wednesday', slots: ['Web Tech (C-301)', 'SE & Agile', 'Break', 'Web Lab', 'Web Lab', 'Sports'] },
    { day: 'Thursday', slots: ['Cloud Comp (C-301)', 'DBMS (C-301)', 'Break', 'Cyber Security', 'Mentoring', 'Project Lab'] },
    { day: 'Friday', slots: ['DBMS Lab', 'DBMS Lab', 'Break', 'Cyber Security', 'Soft Skills', 'Placement Cell'] },
    { day: 'Saturday', slots: ['Tech Talk', 'Hackathon Prep', 'Break', '—', '—', '—'] },
  ],
};

export const TIME_PERIODS = ['09:00 – 10:00', '10:00 – 11:00', '11:00 – 11:15', '11:15 – 12:15', '01:15 – 02:15', '02:15 – 03:15'];

export const ATTENDANCE_TREND = [
  { month: 'Aug', attendance: 88 },
  { month: 'Sep', attendance: 91 },
  { month: 'Oct', attendance: 86 },
  { month: 'Nov', attendance: 90 },
  { month: 'Dec', attendance: 89 },
];

export const EXAM_PERFORMANCE_BY_DEPT = [
  { dept: 'CSE', passRate: 96, avgScore: 84 },
  { dept: 'AI&DS', passRate: 97, avgScore: 86 },
  { dept: 'IT', passRate: 94, avgScore: 82 },
  { dept: 'ECE', passRate: 91, avgScore: 77 },
  { dept: 'EEE', passRate: 89, avgScore: 75 },
  { dept: 'MECH', passRate: 88, avgScore: 74 },
  { dept: 'CIVIL', passRate: 90, avgScore: 76 },
];

export const DEMO_USERS = {
  admin: {
    id: 'ADM-01',
    name: 'Dr. Ramesh Kulkarni',
    email: 'admin@vishnu-demo.edu',
    role: 'admin',
    designation: 'Dean of Academics & System Admin',
    department: 'Administration',
  },
  student: {
    id: 'STU-2301',
    rollNo: 'VEC23CSE042',
    name: 'Ananya Sharma',
    email: 'student@vishnu-demo.edu',
    role: 'student',
    department: 'CSE',
    year: '3rd Year',
    semester: 'Sem 5',
  },
  faculty: {
    id: 'FAC-101',
    name: 'Dr. Ramesh Kulkarni',
    email: 'faculty@vishnu-demo.edu',
    role: 'faculty',
    designation: 'Professor & HOD',
    department: 'CSE',
  },
};
