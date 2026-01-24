import { AuthResponse, Course, Student, User } from '@/types';

// Mock data for demonstration - replace with actual API calls
const mockStudents: Student[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', enrolledCourses: ['1', '2'] },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', enrolledCourses: ['1'] },
  { id: '3', name: 'Bob Wilson', email: 'bob@example.com', enrolledCourses: ['2', '3'] },
];

const mockCourses: Course[] = [
  { id: '1', name: 'Introduction to Programming', description: 'Learn the basics of programming', instructor: 'Dr. Smith' },
  { id: '2', name: 'Data Structures', description: 'Advanced data structures and algorithms', instructor: 'Prof. Johnson' },
  { id: '3', name: 'Web Development', description: 'Full-stack web development course', instructor: 'Ms. Williams' },
];

const mockUsers: { email: string; password: string; user: User }[] = [
  { email: 'admin@example.com', password: 'admin123', user: { id: 'admin-1', name: 'Admin User', email: 'admin@example.com', role: 'admin' } },
  { email: 'student@example.com', password: 'student123', user: { id: 'student-1', name: 'Student User', email: 'student@example.com', role: 'student' } },
];

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Auth API
export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    await delay(500);
    const found = mockUsers.find(u => u.email === email && u.password === password);
    if (!found) {
      throw new Error('Invalid credentials');
    }
    return { user: found.user, token: 'mock-jwt-token' };
  },

  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    await delay(500);
    const exists = mockUsers.find(u => u.email === email);
    if (exists) {
      throw new Error('Email already exists');
    }
    const newUser: User = {
      id: `student-${Date.now()}`,
      name,
      email,
      role: 'student',
    };
    mockUsers.push({ email, password, user: newUser });
    mockStudents.push({ id: newUser.id, name, email, enrolledCourses: [] });
    return { user: newUser, token: 'mock-jwt-token' };
  },
};

// Students API
export const studentsApi = {
  getAll: async (): Promise<Student[]> => {
    await delay(300);
    return [...mockStudents];
  },

  getById: async (id: string): Promise<Student | undefined> => {
    await delay(200);
    return mockStudents.find(s => s.id === id);
  },

  create: async (student: Omit<Student, 'id'>): Promise<Student> => {
    await delay(300);
    const newStudent: Student = {
      ...student,
      id: `student-${Date.now()}`,
    };
    mockStudents.push(newStudent);
    return newStudent;
  },

  update: async (id: string, data: Partial<Student>): Promise<Student> => {
    await delay(300);
    const index = mockStudents.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Student not found');
    mockStudents[index] = { ...mockStudents[index], ...data };
    return mockStudents[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockStudents.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Student not found');
    mockStudents.splice(index, 1);
  },

  assignCourse: async (studentId: string, courseId: string): Promise<Student> => {
    await delay(300);
    const student = mockStudents.find(s => s.id === studentId);
    if (!student) throw new Error('Student not found');
    if (!student.enrolledCourses.includes(courseId)) {
      student.enrolledCourses.push(courseId);
    }
    return student;
  },

  removeCourse: async (studentId: string, courseId: string): Promise<Student> => {
    await delay(300);
    const student = mockStudents.find(s => s.id === studentId);
    if (!student) throw new Error('Student not found');
    student.enrolledCourses = student.enrolledCourses.filter(c => c !== courseId);
    return student;
  },
};

// Courses API
export const coursesApi = {
  getAll: async (): Promise<Course[]> => {
    await delay(300);
    return [...mockCourses];
  },

  getById: async (id: string): Promise<Course | undefined> => {
    await delay(200);
    return mockCourses.find(c => c.id === id);
  },

  create: async (course: Omit<Course, 'id'>): Promise<Course> => {
    await delay(300);
    const newCourse: Course = {
      ...course,
      id: `course-${Date.now()}`,
    };
    mockCourses.push(newCourse);
    return newCourse;
  },

  update: async (id: string, data: Partial<Course>): Promise<Course> => {
    await delay(300);
    const index = mockCourses.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Course not found');
    mockCourses[index] = { ...mockCourses[index], ...data };
    return mockCourses[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockCourses.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Course not found');
    mockCourses.splice(index, 1);
  },
};
