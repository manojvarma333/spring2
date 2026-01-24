import { useState } from 'react';
import { Student, Course } from '@/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface AssignCourseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: Student | null;
  courses: Course[];
  onAssign: (studentId: string, courseIds: string[]) => void;
}

export function AssignCourseDialog({ open, onOpenChange, student, courses, onAssign }: AssignCourseDialogProps) {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen && student) {
      setSelectedCourses([...student.enrolledCourses]);
    }
    onOpenChange(isOpen);
  };

  const toggleCourse = (courseId: string) => {
    setSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (student) {
      onAssign(student.id, selectedCourses);
    }
    onOpenChange(false);
  };

  if (!student) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Courses</DialogTitle>
          <DialogDescription>
            Select courses to assign to {student.name}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4 max-h-[300px] overflow-y-auto">
            {courses.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No courses available</p>
            ) : (
              courses.map((course) => (
                <div key={course.id} className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:bg-accent">
                  <Checkbox
                    id={course.id}
                    checked={selectedCourses.includes(course.id)}
                    onCheckedChange={() => toggleCourse(course.id)}
                  />
                  <Label htmlFor={course.id} className="flex-1 cursor-pointer">
                    <div className="font-medium">{course.name}</div>
                    <div className="text-sm text-muted-foreground">{course.instructor}</div>
                  </Label>
                </div>
              ))
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Assignments
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
