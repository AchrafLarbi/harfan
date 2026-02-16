import {
  mockStudents,
  mockTeachers,
} from "../data/staticData";

export const userManagementAPI = {
  // Get all students
  getStudents: async () => {
    return [...mockStudents];
  },

  // Get all teachers
  getTeachers: async () => {
    return [...mockTeachers];
  },

  // Get student by ID
  getStudentById: async (studentId) => {
    const student = mockStudents.find((s) => s.id === studentId);
    if (!student) throw new Error("الطالب غير موجود");
    return { ...student };
  },

  // Get teacher by ID
  getTeacherById: async (teacherId) => {
    const teacher = mockTeachers.find((t) => t.id === teacherId);
    if (!teacher) throw new Error("المعلم غير موجود");
    return { ...teacher };
  },

  // Activate/Deactivate teacher
  activateTeacher: async (teacherId) => {
    const teacher = mockTeachers.find((t) => t.id === teacherId);
    if (teacher) {
      teacher.is_active = !teacher.is_active;
      return { ...teacher };
    }
    throw new Error("المعلم غير موجود");
  },

  // Activate/Deactivate student
  activateStudent: async (studentId) => {
    const student = mockStudents.find((s) => s.id === studentId);
    if (student) {
      student.is_active = !student.is_active;
      return { ...student };
    }
    throw new Error("الطالب غير موجود");
  },

  // Approve teacher
  approveTeacher: async (teacherId, approve = true) => {
    const teacher = mockTeachers.find((t) => t.id === teacherId);
    if (teacher) {
      teacher.is_approved = approve;
      teacher.approval_status = approve ? "approved" : "rejected";
      return { ...teacher };
    }
    throw new Error("المعلم غير موجود");
  },

  // Delete student
  deleteStudent: async (studentId) => {
    const idx = mockStudents.findIndex((s) => s.id === studentId);
    if (idx !== -1) {
      mockStudents.splice(idx, 1);
    }
    return { success: true };
  },

  // Delete teacher
  deleteTeacher: async (teacherId) => {
    const idx = mockTeachers.findIndex((t) => t.id === teacherId);
    if (idx !== -1) {
      mockTeachers.splice(idx, 1);
    }
    return { success: true };
  },

  // Bulk action
  bulkAction: async (userIds, userType, action) => {
    const list = userType === "student" ? mockStudents : mockTeachers;
    userIds.forEach((id) => {
      const user = list.find((u) => u.id === id);
      if (user) {
        if (action === "activate") user.is_active = true;
        if (action === "deactivate") user.is_active = false;
        if (action === "delete") {
          const idx = list.findIndex((u) => u.id === id);
          if (idx !== -1) list.splice(idx, 1);
        }
      }
    });
    return { success: true };
  },
};
