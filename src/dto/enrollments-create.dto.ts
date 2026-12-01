import * as v from 'class-validator';
export class EnrollmentsCreateDto {
    @v.IsInt()
    @v.Min(1)
    studentId!: number;
    @v.IsInt()
    @v.Min(1)
    courseId!: number;
    @v.Matches(/^\d{4}-\d{2}-\d{2}$/)
    @v.IsDateString({ strict: true })
    dateEnrolled!: string;
    @v.ValidateIf((_o, value) => value !== undefined)
    @v.IsIn(['Active', 'Dropped'])
    status?: string;
}
