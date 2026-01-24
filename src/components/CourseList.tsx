import { Course } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Pencil, Trash2, User } from 'lucide-react';

interface CourseListProps {
  courses: Course[];
  onEdit?: (course: Course) => void;
  onDelete?: (id: string) => void;
  readonly?: boolean;
}

export function CourseList({ courses, onEdit, onDelete, readonly = false }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No courses found
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <Card key={course.id}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-lg">{course.name}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                  <User className="h-3 w-3" />
                  {course.instructor}
                </CardDescription>
              </div>
              {!readonly && (
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => onEdit?.(course)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete?.(course.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{course.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
