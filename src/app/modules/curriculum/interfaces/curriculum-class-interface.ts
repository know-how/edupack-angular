import { CurriculumCourseInterface } from './curriculum-course-interface';

export interface CurriculumClassInterface {
    id?: number;
    courseId: number;
    course?: CurriculumCourseInterface;
    academicYearId: number;
    semesterId?: number;
    name: string; // "Section A"
    instructorId?: number;
    instructor?: { id: number; name?: string; email?: string; code?: string | null; label?: string } | null;
    capacity?: number;
}
