import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_USERS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_FACULTY,
  INITIAL_FEES,
  INITIAL_RESULTS,
  INITIAL_STUDENTS,
  INITIAL_TIMETABLE,
} from '../data/seedData';

const CollegeContext = createContext(null);
const STORAGE_KEY = 'vec_cms_state_v1';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore storage errors
  }
  return {
    students: INITIAL_STUDENTS,
    faculty: INITIAL_FACULTY,
    results: INITIAL_RESULTS,
    fees: INITIAL_FEES,
    assignments: INITIAL_ASSIGNMENTS,
    announcements: INITIAL_ANNOUNCEMENTS,
    timetable: INITIAL_TIMETABLE,
    attendanceLog: {}, // { 'YYYY-MM-DD|CS501': { 'STU-2301': 'Present' } }
    currentUser: DEMO_USERS.admin,
    inquiries: [],
  };
}

export function CollegeProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const setRole = (role) => {
    const user = DEMO_USERS[role] || DEMO_USERS.admin;
    setState((prev) => ({ ...prev, currentUser: user }));
  };

  const loginAs = (role, customEmail) => {
    const base = DEMO_USERS[role] || DEMO_USERS.student;
    setState((prev) => ({
      ...prev,
      currentUser: { ...base, email: customEmail || base.email },
    }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUser: null }));
  };

  // Student CRUD
  const addStudent = (student) => {
    const newStu = {
      ...student,
      id: `STU-${Date.now().toString().slice(-4)}`,
      status: student.status || 'Active',
      attendancePct: Number(student.attendancePct ?? 90),
      cgpa: Number(student.cgpa ?? 8.0),
    };
    setState((prev) => ({ ...prev, students: [newStu, ...prev.students] }));
    return newStu;
  };
  const updateStudent = (id, updates) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }));
  };
  const deleteStudent = (id) => {
    setState((prev) => ({
      ...prev,
      students: prev.students.filter((s) => s.id !== id),
    }));
  };

  // Faculty CRUD
  const addFaculty = (member) => {
    const newFac = {
      ...member,
      id: `FAC-${Date.now().toString().slice(-3)}`,
      status: member.status || 'Active',
      subjects: Array.isArray(member.subjects)
        ? member.subjects
        : String(member.subjects || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
    };
    setState((prev) => ({ ...prev, faculty: [newFac, ...prev.faculty] }));
  };
  const updateFaculty = (id, updates) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.map((f) =>
        f.id === id
          ? {
              ...f,
              ...updates,
              subjects: Array.isArray(updates.subjects)
                ? updates.subjects
                : String(updates.subjects || '')
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
            }
          : f
      ),
    }));
  };
  const deleteFaculty = (id) => {
    setState((prev) => ({
      ...prev,
      faculty: prev.faculty.filter((f) => f.id !== id),
    }));
  };

  // Attendance
  const saveAttendance = (key, records) => {
    setState((prev) => {
      const updatedStudents = prev.students.map((stu) => {
        const mark = records[stu.id];
        if (!mark) return stu;
        const delta = mark === 'Present' ? 0.4 : mark === 'Late' ? 0 : -1.2;
        const nextPct = Math.max(45, Math.min(100, Math.round(stu.attendancePct + delta)));
        return { ...stu, attendancePct: nextPct };
      });
      return {
        ...prev,
        students: updatedStudents,
        attendanceLog: { ...prev.attendanceLog, [key]: records },
      };
    });
  };

  // Results
  const addOrUpdateResult = (entry) => {
    const internal = Number(entry.internal || 0);
    const external = Number(entry.external || 0);
    const total = internal + external;
    const grade =
      total >= 90 ? 'O' : total >= 80 ? 'A+' : total >= 70 ? 'A' : total >= 60 ? 'B+' : total >= 50 ? 'B' : total >= 40 ? 'C' : 'F';
    const status = total >= 40 ? 'Pass' : 'Fail';
    const clean = { ...entry, internal, external, total, grade, status };

    setState((prev) => {
      if (entry.id) {
        return {
          ...prev,
          results: prev.results.map((r) => (r.id === entry.id ? { ...r, ...clean } : r)),
        };
      }
      return {
        ...prev,
        results: [{ ...clean, id: `RES-${Date.now()}` }, ...prev.results],
      };
    });
  };
  const deleteResult = (id) => {
    setState((prev) => ({ ...prev, results: prev.results.filter((r) => r.id !== id) }));
  };

  // Fees
  const payFee = (feeId) => {
    const today = new Date().toISOString().slice(0, 10);
    const receiptNo = `VEC-RCP-2026-${Math.floor(100 + Math.random() * 900)}`;
    setState((prev) => ({
      ...prev,
      fees: prev.fees.map((f) =>
        f.id === feeId ? { ...f, paidAmount: f.amount, status: 'Paid', paidDate: today, receiptNo } : f
      ),
    }));
    return receiptNo;
  };
  const addFeeInvoice = (invoice) => {
    const newFee = {
      ...invoice,
      id: `FEE-${Math.floor(5100 + Math.random() * 900)}`,
      amount: Number(invoice.amount),
      paidAmount: Number(invoice.paidAmount || 0),
      status: Number(invoice.paidAmount || 0) >= Number(invoice.amount) ? 'Paid' : 'Pending',
      paidDate: null,
      receiptNo: null,
    };
    setState((prev) => ({ ...prev, fees: [newFee, ...prev.fees] }));
  };

  // Assignments
  const addAssignment = (asg) => {
    const newAsg = {
      ...asg,
      id: `ASG-${Math.floor(200 + Math.random() * 799)}`,
      maxMarks: Number(asg.maxMarks || 20),
      submittedCount: 0,
      totalCount: 60,
      status: 'Pending',
      studentScore: null,
    };
    setState((prev) => ({ ...prev, assignments: [newAsg, ...prev.assignments] }));
  };
  const submitAssignment = (id) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id
          ? { ...a, status: 'Submitted', submittedCount: Math.min(a.totalCount, a.submittedCount + 1) }
          : a
      ),
    }));
  };
  const gradeAssignment = (id, score) => {
    setState((prev) => ({
      ...prev,
      assignments: prev.assignments.map((a) =>
        a.id === id ? { ...a, status: 'Graded', studentScore: Number(score) } : a
      ),
    }));
  };

  // Announcements
  const addAnnouncement = (ann) => {
    const newAnn = {
      ...ann,
      id: `ANN-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({ ...prev, announcements: [newAnn, ...prev.announcements] }));
  };
  const deleteAnnouncement = (id) => {
    setState((prev) => ({ ...prev, announcements: prev.announcements.filter((a) => a.id !== id) }));
  };

  // Timetable cell edit
  const updateTimetableSlot = (dept, dayIndex, slotIndex, value) => {
    setState((prev) => {
      const deptRows = prev.timetable[dept] ? [...prev.timetable[dept]] : [];
      const row = { ...deptRows[dayIndex], slots: [...deptRows[dayIndex].slots] };
      row.slots[slotIndex] = value;
      deptRows[dayIndex] = row;
      return { ...prev, timetable: { ...prev.timetable, [dept]: deptRows } };
    });
  };

  // Contact Inquiry
  const addInquiry = (inquiry) => {
    setState((prev) => ({
      ...prev,
      inquiries: [{ ...inquiry, id: Date.now(), date: new Date().toISOString().slice(0, 10) }, ...prev.inquiries],
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      students: INITIAL_STUDENTS,
      faculty: INITIAL_FACULTY,
      results: INITIAL_RESULTS,
      fees: INITIAL_FEES,
      assignments: INITIAL_ASSIGNMENTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      timetable: INITIAL_TIMETABLE,
      attendanceLog: {},
      currentUser: DEMO_USERS.admin,
      inquiries: [],
    });
  };

  return (
    <CollegeContext.Provider
      value={{
        ...state,
        setRole,
        loginAs,
        logout,
        addStudent,
        updateStudent,
        deleteStudent,
        addFaculty,
        updateFaculty,
        deleteFaculty,
        saveAttendance,
        addOrUpdateResult,
        deleteResult,
        payFee,
        addFeeInvoice,
        addAssignment,
        submitAssignment,
        gradeAssignment,
        addAnnouncement,
        deleteAnnouncement,
        updateTimetableSlot,
        addInquiry,
        resetDemoData,
      }}
    >
      {children}
    </CollegeContext.Provider>
  );
}

export function useCollege() {
  const ctx = useContext(CollegeContext);
  if (!ctx) throw new Error('useCollege must be used inside CollegeProvider');
  return ctx;
}
