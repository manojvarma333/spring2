export type UserRole = 'admin' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  enrolledCourses: string[];
}

export interface Course {
  id: string;
  name: string;
  description: string;
  instructor: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
