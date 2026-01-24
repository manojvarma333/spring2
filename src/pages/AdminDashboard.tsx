import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/Navbar';
import { StudentTable } from '@/components/StudentTable';
import { CourseList } from '@/components/CourseList';
import { StudentFormDialog } from '@/components/StudentFormDialog';
import { CourseFormDialog } from '@/components/CourseFormDialog';
import { AssignCourseDialog } from '@/components/AssignCourseDialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { studentsApi, coursesApi } from '@/services/api';
import { Student, Course } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Plus, Users, BookOpen, GraduationCap } from 'lucide-react';

export default function AdminDashboard() {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [students, setStudents] = useState<Student[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  // Dialog states
  const [studentDialogOpen, setStudentDialogOpen] = useState(false);
  const [courseDialogOpen, setCourseDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [assigningStudent, setAssigningStudent] = useState<Student | null>(null);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'admin')) {
      navigate('/login');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [studentsData, coursesData] = await Promise.all([
        studentsApi.getAll(),
        coursesApi.getAll(),
      ]);
      setStudents(studentsData);
      setCourses(coursesData);
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  // Student handlers
  const handleAddStudent = () => {
    setEditingStudent(null);
    setStudentDialogOpen(true);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setStudentDialogOpen(true);
  };

  const handleDeleteStudent = async (id: string) => {
    try {
      await studentsApi.delete(id);
      setStudents(prev => prev.filter(s => s.id !== id));
      toast({ title: 'Success', description: 'Student deleted successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete student', variant: 'destructive' });
    }
  };

  const handleStudentSubmit = async (data: { name: string; email: string }) => {
    try {
      if (editingStudent) {
        const updated = await studentsApi.update(editingStudent.id, data);
        setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
        toast({ title: 'Success', description: 'Student updated successfully' });
      } else {
        const created = await studentsApi.create({ ...data, enrolledCourses: [] });
        setStudents(prev => [...prev, created]);
        toast({ title: 'Success', description: 'Student added successfully' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    }
  };

  const handleAssignCourse = (student: Student) => {
    setAssigningStudent(student);
    setAssignDialogOpen(true);
  };

  const handleAssignSubmit = async (studentId: string, courseIds: string[]) => {
    try {
      const student = students.find(s => s.id === studentId);
      if (student) {
        await studentsApi.update(studentId, { enrolledCourses: courseIds });
        setStudents(prev => prev.map(s => 
          s.id === studentId ? { ...s, enrolledCourses: courseIds } : s
        ));
        toast({ title: 'Success', description: 'Courses assigned successfully' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to assign courses', variant: 'destructive' });
    }
  };

  // Course handlers
  const handleAddCourse = () => {
    setEditingCourse(null);
    setCourseDialogOpen(true);
  };

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course);
    setCourseDialogOpen(true);
  };

  const handleDeleteCourse = async (id: string) => {
    try {
      await coursesApi.delete(id);
      setCourses(prev => prev.filter(c => c.id !== id));
      toast({ title: 'Success', description: 'Course deleted successfully' });
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to delete course', variant: 'destructive' });
    }
  };

  const handleCourseSubmit = async (data: { name: string; description: string; instructor: string }) => {
    try {
      if (editingCourse) {
        const updated = await coursesApi.update(editingCourse.id, data);
        setCourses(prev => prev.map(c => c.id === updated.id ? updated : c));
        toast({ title: 'Success', description: 'Course updated successfully' });
      } else {
        const created = await coursesApi.create(data);
        setCourses(prev => [...prev, created]);
        toast({ title: 'Success', description: 'Course added successfully' });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Operation failed', variant: 'destructive' });
    }
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage students and courses</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{students.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{courses.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Enrollments</CardTitle>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {students.reduce((acc, s) => acc + s.enrolledCourses.length, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="students" className="space-y-4">
          <TabsList>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Student Management</h2>
              <Button onClick={handleAddStudent}>
                <Plus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </div>
            <StudentTable
              students={students}
              courses={courses}
              onEdit={handleEditStudent}
              onDelete={handleDeleteStudent}
              onAssignCourse={handleAssignCourse}
            />
          </TabsContent>

          <TabsContent value="courses" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Course Management</h2>
              <Button onClick={handleAddCourse}>
                <Plus className="h-4 w-4 mr-2" />
                Add Course
              </Button>
            </div>
            <CourseList
              courses={courses}
              onEdit={handleEditCourse}
              onDelete={handleDeleteCourse}
            />
          </TabsContent>
        </Tabs>

        {/* Dialogs */}
        <StudentFormDialog
          open={studentDialogOpen}
          onOpenChange={setStudentDialogOpen}
          student={editingStudent}
          onSubmit={handleStudentSubmit}
        />
        <CourseFormDialog
          open={courseDialogOpen}
          onOpenChange={setCourseDialogOpen}
          course={editingCourse}
          onSubmit={handleCourseSubmit}
        />
        <AssignCourseDialog
          open={assignDialogOpen}
          onOpenChange={setAssignDialogOpen}
          student={assigningStudent}
          courses={courses}
          onAssign={handleAssignSubmit}
        />
      </main>
    </div>
  );
}
